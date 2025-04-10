namespace WebApp1.Models;

public sealed record Student
{
    public int MaritalStatus { get; init; }
    public int ApplicationMode { get; init; }
    public int ApplicationOrder { get; init; }
    public int Course { get; init; }
    public int DaytimeEveningAttendance { get; init; }
    public int PreviousQualification { get; init; }
    public int Nacionality { get; init; }
    public int MothersQualification { get; init; }
    public int FathersQualification { get; init; }
    public int MothersOccupation { get; init; }
    public int FathersOccupation { get; init; }
    public int Displaced { get; init; }
    public int EducationalSpecialNeeds { get; init; }
    public int Debtor { get; init; }
    public int TuitionFeesUpToDate { get; init; }
    public int Gender { get; init; }
    public int ScholarshipHolder { get; init; }
    public int AgeAtEnrollment { get; init; }
    public int International { get; init; }
    public float CurricularUnits1stSemGradeCredited { get; init; }
    public float CurricularUnits1stSemGradeEnrolled { get; init; }
    public float CurricularUnits1stSemGradeEvaluations { get; init; }
    public float CurricularUnits1stSemGradeApproved { get; init; }
    public float CurricularUnits1stSemGrade { get; init; }
    public float CurricularUnits1stSemGradeWithoutEvaluation { get; init; }
    public float CurricularUnits2ndSemGradeCredited { get; init; }
    public float CurricularUnits2ndSemGradeEnrolled { get; init; }
    public float CurricularUnits2ndSemGradeEvaluations { get; init; }
    public float CurricularUnits2ndSemGradeApproved { get; init; }
    public float CurricularUnits2ndSemGrade { get; init; }
    public float CurricularUnits2ndSemGradeWithoutEvaluation { get; init; }
    public float UnemploymentRate { get; init; }
    public float InflationRate { get; init; }
    public float GDP { get; init; }
    public string Target { get; init; }
    public string FirstName { get; init; }
    public string LastName { get; init; }
    public DateTime DateOfBirth { get; init; }
}