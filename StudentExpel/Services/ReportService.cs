using PdfSharpCore.Drawing;
using PdfSharpCore.Pdf;
using PuppeteerSharp;
using PuppeteerSharp.Media;
using System.Text.RegularExpressions;
using WebApp1.Models;
using WebApp1.Services.Interfaces;

namespace WebApp1.Services;

public sealed class ReportService : IReportService
{
    // Pseudocode:
    // - (Added) Inject IHttpContextAccessor for building absolute URL.
    // - Implement GeneratePdfAsync:
    //   1. Obtain current HttpRequest; throw if null.
    //   2. Build base URL (scheme + host) and append /profile/1.
    //   3. Ensure Chromium is downloaded via BrowserFetcher.
    //   4. Launch headless browser (respect cancellation token).
    //   5. Open new page and navigate to target URL waiting for network idle.
    //   6. Serialize predictionString safely for JS context.
    //   7. Execute window.SetJesonPrediction(serializedString).
    //   8. Optional small delay to allow client-side rendering.
    //   9. Generate PDF (PrintBackground = true) and copy to MemoryStream.
    //   10. Return byte array.
    // - Existing GenerateReportAsync retained (unchanged).
    // - Helper methods unchanged.

    private const int LineHeight = 20;
    private const int Margin = 50;
    private const int ScoreXPosition = Margin + 400;
    private readonly IExpelService _expelService;

    public ReportService(IExpelService expelService)
    {
        _expelService = expelService;
    }

    public async Task<byte[]> GenerateReportAsync(IFormFile file,
        CancellationToken cancellationToken)
    {
        var predictions = await _expelService.PredictExpulsionAsync(file, cancellationToken);

        var document = new PdfDocument();
        var page = document.AddPage();
        var graphics = XGraphics.FromPdfPage(page);

        var font = new XFont("Arial", 12, XFontStyle.Regular);
        var yPosition = Margin + 40;

        WriteHeader(graphics, font, ref yPosition);

        foreach (var student in predictions)
        {
            if (IsPageFull(yPosition, page.Height))
            {
                page = AddNewPage(document, out graphics);
                yPosition = Margin;
            }

            DrawStudentInfo(page, graphics, font, student, ref yPosition);
        }

        return SaveDocumentToByteArray(document);
    }

    private static void WriteHeader(XGraphics graphics, XFont font, ref int yPosition)
    {
        graphics.DrawString("Student Prediction Report", font, XBrushes.Black, new XPoint(Margin, Margin));
        graphics.DrawString("First Name", font, XBrushes.Black, new XPoint(Margin, yPosition));
        graphics.DrawString("Last Name", font, XBrushes.Black, new XPoint(Margin + 100, yPosition));
        graphics.DrawString("Date of Birth", font, XBrushes.Black, new XPoint(Margin + 200, yPosition));
        graphics.DrawString("Expelled", font, XBrushes.Black, new XPoint(Margin + 300, yPosition));
        graphics.DrawString("Prediction Scores", font, XBrushes.Black, new XPoint(Margin + 400, yPosition));
        graphics.DrawLine(XPens.Black, Margin, yPosition + 10, 550, yPosition + 10);

        yPosition += LineHeight + 10;
    }

    private static void DrawStudentInfo(
        PdfPage page,
        XGraphics graphics,
        XFont font,
        StudentPredictionResult student,
        ref int yPosition)
    {
        graphics.DrawString(student.StudentInfo.FirstName, font, XBrushes.Black, new XPoint(Margin, yPosition));
        graphics.DrawString(student.StudentInfo.LastName, font, XBrushes.Black, new XPoint(Margin + 100, yPosition));
        graphics.DrawString(student.StudentInfo.DateOfBirth.ToString("MM/dd/yyyy"), font, XBrushes.Black,
            new XPoint(Margin + 200, yPosition));
        graphics.DrawString(student.Expelled, font, XBrushes.Black, new XPoint(Margin + 300, yPosition));

        var scores = string.Join(", ", student.Score);
        var scoreWidth = graphics.MeasureString(scores, font).Width;

        if (ScoreXPosition + scoreWidth > page.Width - Margin)
            WrapText(page, graphics, font, scores, ref yPosition);
        else
            graphics.DrawString(scores, font, XBrushes.Black, new XPoint(ScoreXPosition, yPosition));

        yPosition += LineHeight;
    }

    private static void WrapText(PdfPage page,
        XGraphics graphics,
        XFont font,
        string text,
        ref int yPosition)
    {
        var words = text.Split(' ');
        var line = string.Empty;
        foreach (var word in words)
        {
            var testLine = string.IsNullOrEmpty(line) ? word : line + " " + word;
            var testWidth = graphics.MeasureString(testLine, font).Width;

            if (testWidth > page.Width - Margin - ScoreXPosition)
            {
                graphics.DrawString(line, font, XBrushes.Black, new XPoint(ScoreXPosition, yPosition));
                yPosition += LineHeight;
                line = word;
            }
            else
            {
                line = testLine;
            }
        }

        graphics.DrawString(line, font, XBrushes.Black, new XPoint(ScoreXPosition, yPosition));
    }

    private static bool IsPageFull(int yPosition, double pageHeight)
    {
        return yPosition + LineHeight > pageHeight - Margin;
    }

    private static PdfPage AddNewPage(PdfDocument document, out XGraphics graphics)
    {
        var page = document.AddPage();
        graphics = XGraphics.FromPdfPage(page);
        return page;
    }

    private static byte[] SaveDocumentToByteArray(PdfDocument document)
    {
        using var stream = new MemoryStream();
        document.Save(stream, false);
        stream.Position = 0;
        return stream.ToArray();
    }

    public async Task<byte[]> GeneratePdfAsync(string predictionString, CancellationToken cancellationToken)
    {
        var baseUrl = $"http://nomoredropouts.eu-central-1.elasticbeanstalk.com";
        var targetUrl = $"{baseUrl}/profile/1";

        var launchOptions = new LaunchOptions
        {
            Headless = true,
            ExecutablePath = "/opt/chrome-linux/chrome",
            Args = new[]
            {
                "--no-sandbox",
                "--disable-setuid-sandbox",
                "--disable-dev-shm-usage",
                "--disable-gpu",
                "--single-process"
            }
        };

        await using var browser = await Puppeteer.LaunchAsync(launchOptions);
        await using var page = await browser.NewPageAsync();

        await page.GoToAsync(targetUrl, new NavigationOptions
        {
            WaitUntil = new[] { WaitUntilNavigation.Networkidle0 }
        });

        predictionString = Regex.Escape(predictionString);
        await page.EvaluateExpressionAsync($"window.SetJsonPrediction(`{predictionString}`);");
        await page.WaitForSelectorAsync("#pdfsection");

        var pdfBytes = await page.PdfDataAsync(new PdfOptions
        {
            PrintBackground = true,
            Format = PaperFormat.A4,
            MarginOptions = new MarginOptions { Bottom = 20, Top = 20, Left = 35, Right = 35 }
        });

        return pdfBytes;
    }
}