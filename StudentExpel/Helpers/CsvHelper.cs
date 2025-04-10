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

            var columns = headerLine.Split(',');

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
        if (columns.Length != ColumnsOptions.RequiredColumns.Count)
            throw new InvalidOperationException(
                $"Column count mismatch. Expected {ColumnsOptions.RequiredColumns.Count}, but got {columns.Length}.");
    }

    private static void ValidateColumnNames(string[] columns)
    {
        for (var i = 0; i < ColumnsOptions.RequiredColumns.Count; i++)
            if (!string.Equals(columns[i].Trim(), ColumnsOptions.RequiredColumns[i],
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

        while (!reader.EndOfStream)
        {
            var line = (await reader.ReadLineAsync(cancellationToken))!;
            var values = line.Split(',');

            var record = CreateStudentRecord(values);
            students.Add(record);
        }

        return students;
    }

    private static Student CreateStudentRecord(string[] values)
    {
        return new Student
        {
            MaritalStatus = int.Parse(values[0]),
            ApplicationMode = int.Parse(values[1]),
            ApplicationOrder = int.Parse(values[2]),
            Course = int.Parse(values[3]),
            DaytimeEveningAttendance = int.Parse(values[4]),
            PreviousQualification = int.Parse(values[5]),
            Nacionality = int.Parse(values[6]),
            MothersQualification = int.Parse(values[7]),
            FathersQualification = int.Parse(values[8]),
            MothersOccupation = int.Parse(values[9]),
            FathersOccupation = int.Parse(values[10]),
            Displaced = int.Parse(values[11]),
            EducationalSpecialNeeds = int.Parse(values[12]),
            Debtor = int.Parse(values[13]),
            TuitionFeesUpToDate = int.Parse(values[14]),
            Gender = int.Parse(values[15]),
            ScholarshipHolder = int.Parse(values[16]),
            AgeAtEnrollment = int.Parse(values[17]),
            International = int.Parse(values[18]),
            CurricularUnits1stSemGradeCredited = float.Parse(values[19]),
            CurricularUnits1stSemGradeEnrolled = float.Parse(values[20]),
            CurricularUnits1stSemGradeEvaluations = float.Parse(values[21]),
            CurricularUnits1stSemGradeApproved = float.Parse(values[22]),
            CurricularUnits1stSemGrade = float.Parse(values[23]),
            CurricularUnits1stSemGradeWithoutEvaluation = float.Parse(values[24]),
            CurricularUnits2ndSemGradeCredited = float.Parse(values[25]),
            CurricularUnits2ndSemGradeEnrolled = float.Parse(values[26]),
            CurricularUnits2ndSemGradeEvaluations = float.Parse(values[27]),
            CurricularUnits2ndSemGradeApproved = float.Parse(values[28]),
            CurricularUnits2ndSemGrade = float.Parse(values[29]),
            CurricularUnits2ndSemGradeWithoutEvaluation = float.Parse(values[30]),
            UnemploymentRate = float.Parse(values[31]),
            InflationRate = float.Parse(values[32]),
            GDP = float.Parse(values[33]),
            Target = values[34],
            FirstName = values[35],
            LastName = values[36],
            DateOfBirth = DateTime.Parse(values[37])
        };
    }
}