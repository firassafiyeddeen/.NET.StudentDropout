using System.Text.RegularExpressions;
using WebApp1.Configurations;
using WebApp1.Models;

namespace WebApp1.Helpers;

public static class CsvHelper
{
    public static void Validate(IFormFile file)
    {
        if (!file.FileName.EndsWith(".csv", StringComparison.OrdinalIgnoreCase))
            throw new InvalidOperationException("Invalid file format. Please upload a CSV file");

        try
        {
            using var stream = file.OpenReadStream();
            using var reader = new StreamReader(stream);
            var headerLine = reader.ReadLine();

            if (headerLine is null)
                throw new InvalidOperationException("The CSV file is empty.");
            var pattern = ",(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)";
            var columns = Regex.Split(headerLine, pattern);
            columns = columns.Select(x => x.Replace("_", " ")).ToArray();
            ValidateColumnCount(columns);
            ValidateColumnNames(columns);
        }
        catch (Exception ex)
        {
            throw new InvalidOperationException($"Error reading CSV file: {ex.Message}");
        }
    }

    private static void ValidateColumnCount(string[] columns)
    {
        if (columns.Length < ColumnsOptions.RequiredColumns.Count)
            throw new InvalidOperationException(
                $"Column count mismatch. Expected {ColumnsOptions.RequiredColumns.Count}, but got {columns.Length}.");
    }

    private static void ValidateColumnNames(string[] columns)
    {
        for (var i = 0; i < ColumnsOptions.RequiredColumns.Count; i++)
            if (!string.Equals(columns[i].Trim(), ColumnsOptions.RequiredColumns[i].Trim(),
                    StringComparison.OrdinalIgnoreCase))
                throw new InvalidOperationException(
                    $"Column mismatch at position {i + 1}. Expected '{ColumnsOptions.RequiredColumns[i]}', but got '{columns[i]}'.");
    }

    public static async Task<List<Student>> ReadAsync(IFormFile file, CancellationToken cancellationToken)
    {
        var students = new List<Student>();

        await using var stream = file.OpenReadStream();
        using var reader = new StreamReader(stream);

        await reader.ReadLineAsync(cancellationToken);
        var index = 0;
        while (!reader.EndOfStream)
        {
            var line = (await reader.ReadLineAsync(cancellationToken))!;
            if (string.IsNullOrWhiteSpace(line)) continue;
            var pattern = ",(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)";
            var values = Regex.Split(line, pattern);
            var record = CreateStudentRecord(values, index++);
            students.Add(record);
        }

        return students;
    }

    private static Student CreateStudentRecord(string[] values, int index)
    {
        return Student.FromCsv(values, index);
    }
}