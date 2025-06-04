using System.Globalization;
using static MLStudentExpel;

namespace WebApp1.Models;

public sealed record Student
{
    public int Id { get; init; }
    public string FirstName => RandomNames.Names[Id].FirstName;
    public string LastName => RandomNames.Names[Id].LastName;
    public string StudentID { get; init; }
    public DateTime DateOfBirth { get; init; }
    public int Age { get; init; }
    public string Gender { get; init; }
    public string Ethnicity { get; init; }
    public string SexualOrientation { get; init; }
    public string Disabilities { get; init; }
    public string Nationality { get; init; }
    public string Residence { get; init; }
    public string Country { get; init; }
    public string HighSchool { get; init; }
    public string CountrySchool { get; init; }
    public string IfOtherSpecify { get; init; }
    public string CurrentProgram { get; init; }
    public int ProfessionalExperience { get; init; }
    public bool FirstYearGeneration { get; init; }
    public bool CalendarSchedule { get; init; }
    public string ProgramStructure { get; init; }
    public int StudentsPerClass { get; init; }
    public bool CourseEvaluation { get; init; }
    public bool TeacherEvaluation { get; init; }
    public double Grades { get; init; }
    public bool OrgChart { get; init; }
    public bool AdmissionSupport { get; init; }
    public bool FinancialSupport { get; init; }
    public bool LegalAssistance { get; init; }
    public bool AcademicSupport { get; init; }
    public bool PsychologicalSupport { get; init; }
    public bool CareerSupport { get; init; }
    public bool ITSupport { get; init; }
    public bool InternationalOffice { get; init; }
    public bool Mentorship { get; init; }
    public bool StudentLifeCoord { get; init; }
    public bool StudentCouncil { get; init; }
    public bool ComplaintsFramework { get; init; }
    public bool ResolutionFramework { get; init; }
    public double ResolvedUnresolvedComplaints { get; init; }
    public bool InfoSystem { get; init; }
    public bool WithdrawalSystem { get; init; }
    public bool DropoutSystem { get; init; }
    public bool CommunicationSystem { get; init; }
    public bool LatePaymentPerStudentCode { get; init; }
    public bool OrientationMaterial { get; init; }
    public bool CareerMaterial { get; init; }
    public bool PreRequisiteCourses { get; init; }
    public bool LegalMaterial { get; init; }
    public bool AcademicSupportMaterial { get; init; }
    public bool ServicesMaterial { get; init; }
    public bool DigitalPlatformMaterial { get; init; }
    public double Attendance { get; init; }
    public double FamilyIncome { get; init; }
    public int SocialActivity { get; init; }
    public double AcademicPerformance { get; init; }
    public int ExtraCurricular { get; init; }
    public double DistanceFromCampus { get; set; } = Math.Round(new Random().NextDouble() * (3.0 - 2) + 2, 2);
    public double MentalHealth { get; set; } = Math.Round(new Random().NextDouble() * (3.0 - 1.3) + 1.3, 2);
    public string OrientationHighSchoolLevel { get; private set; }
    public string OrientationUniversityLevel { get; private set; }
    public string ProgramSatisfaction { get; private set; }
    public string ContentSatisfaction { get; private set; }
    public string StudiesJobRelation { get; private set; }
    public string PersonalEfforts { get; private set; }
    public bool TutorialSupport { get; private set; }
    public bool ParentalSupport { get; private set; }
    public bool ThinkingOfChangingMajor { get; private set; }
    public bool ThinkingOfTransferringOtherUni { get; private set; }
    public string DroppingOut { get; init; }

    public static Student FromCsv(string[] values, int index)
    {
        return new Student
        {
            Id = index,
            StudentID = values[0],
            DateOfBirth = DateTime.ParseExact(values[1], "yyyy-MM-dd", CultureInfo.InvariantCulture),
            Age = int.Parse(values[2]),
            Gender = values[3],
            Ethnicity = values[4],
            SexualOrientation = values[5],
            Disabilities = values[6],
            Nationality = values[7],
            Residence = values[8],
            Country = values[9],
            HighSchool = values[10],
            CountrySchool = values[11],
            IfOtherSpecify = values[12],
            CurrentProgram = values[13],
            ProfessionalExperience = int.Parse(values[14]),
            FirstYearGeneration = values[15] == "1",
            CalendarSchedule = values[16] == "1",
            ProgramStructure = values[17],
            StudentsPerClass = int.Parse(values[18]),
            CourseEvaluation = values[19] == "1",
            TeacherEvaluation = values[20] == "1",
            Grades = double.Parse(values[21]),
            OrgChart = values[22] == "1",
            AdmissionSupport = values[23] == "1",
            FinancialSupport = values[24] == "1",
            LegalAssistance = values[25] == "1",
            AcademicSupport = values[26] == "1",
            PsychologicalSupport = values[27] == "1",
            CareerSupport = values[28] == "1",
            ITSupport = values[29] == "1",
            InternationalOffice = values[30] == "1",
            Mentorship = values[31] == "1",
            StudentLifeCoord = values[32] == "1",
            StudentCouncil = values[33] == "1",
            ComplaintsFramework = values[34] == "1",
            ResolutionFramework = values[35] == "1",
            ResolvedUnresolvedComplaints = double.Parse(values[36]),
            InfoSystem = values[37] == "1",
            WithdrawalSystem = values[38] == "1",
            DropoutSystem = values[39] == "1",
            CommunicationSystem = values[40] == "1",
            LatePaymentPerStudentCode = values[41] == "1",
            OrientationMaterial = values[42] == "1",
            CareerMaterial = values[43] == "1",
            PreRequisiteCourses = values[44] == "1",
            LegalMaterial = values[45] == "1",
            AcademicSupportMaterial = values[46] == "1",
            ServicesMaterial = values[47] == "1",
            DigitalPlatformMaterial = values[48] == "1",
            Attendance = double.Parse(values[49]),
            FamilyIncome = double.Parse(values[50]),
            SocialActivity = int.Parse(values[51]),
            AcademicPerformance = double.Parse(values[52]),
            ExtraCurricular = int.Parse(values[53]),
            OrientationHighSchoolLevel = values[54],
            OrientationUniversityLevel = values[55],
            ProgramSatisfaction = values[56],
            ContentSatisfaction = values[57],
            StudiesJobRelation = values[58],
            PersonalEfforts = values[59],
            TutorialSupport = values[60] == "1",
            ParentalSupport = values[61] == "1",
            ThinkingOfChangingMajor = values[62] == "1",
            ThinkingOfTransferringOtherUni = values[63] == "1"
        };
    }
    public ModelInput ToModelInput()
    {
        return new ModelInput
        {
            Sexual_Orientation = this.SexualOrientation,
            Disabilities = this.Disabilities,
            Nationality = this.Nationality,
            Residence = this.Residence,
            Country = this.Country,
            High_School = this.HighSchool,
            Country__School_ = this.CountrySchool,
            Current_Program = this.CurrentProgram,
            Professional_Experience = this.ProfessionalExperience.ToString(),
            _1st_Year_Generation__1_0_ = this.FirstYearGeneration ? 1.0f : 0.0f,
            Calendar_Schedule__1_0_ = this.CalendarSchedule ? 1.0f : 0.0f,
            Program_Structure__Enrollment_ = this.ProgramStructure,
            Students_per_Class = this.StudentsPerClass.ToString(),
            Course_Evaluation__1_0_ = this.CourseEvaluation ? 1.0f : 0.0f,
            Teacher_Evaluation__1_0_ = this.TeacherEvaluation ? 1.0f : 0.0f,
            Grades__via_Student_ID_ = (float)this.Grades,
            Org_Chart__1_0_ = this.OrgChart ? 1.0f : 0.0f,
            Admission_Support__1_0_ = this.AdmissionSupport ? 1.0f : 0.0f,
            Financial_Support__1_0_ = this.FinancialSupport ? 1.0f : 0.0f,
            Legal_Assistance__1_0_ = this.LegalAssistance ? 1.0f : 0.0f,
            Academic_Support__1_0_ = this.AcademicSupport ? 1.0f : 0.0f,
            Psychological_Support__1_0_ = this.PsychologicalSupport ? 1.0f : 0.0f,
            Career_Support__1_0_ = this.CareerSupport ? 1.0f : 0.0f,
            IT_Support__1_0_ = this.ITSupport ? 1.0f : 0.0f,
            International_Office__1_0_ = this.InternationalOffice ? 1.0f : 0.0f,
            Mentorship__1_0_ = this.Mentorship ? 1.0f : 0.0f,
            Student_Life_Coord___1_0_ = this.StudentLifeCoord ? 1.0f : 0.0f,
            Student_Council__1_0_ = this.StudentCouncil ? 1.0f : 0.0f,
            Complaints_Framework__1_0_ = this.ComplaintsFramework ? 1.0f : 0.0f,
            Resolution_Framework__1_0_ = this.ResolutionFramework ? 1.0f : 0.0f,
            ___Resolved_Unresolved_Complaints = (float)this.ResolvedUnresolvedComplaints,
            Info_System__1_0_ = this.InfoSystem ? 1.0f : 0.0f,
            Withdrawal_System__1_0_ = this.WithdrawalSystem ? 1.0f : 0.0f,
            Dropout_System__1_0_ = this.DropoutSystem ? 1.0f : 0.0f,
            Communication_System__1_0_ = this.CommunicationSystem ? 1.0f : 0.0f,
            Late_Payment_per_Student_Code__1_0_ = this.LatePaymentPerStudentCode ? 1.0f : 0.0f,
            Orientation_Material__1_0_ = this.OrientationMaterial ? 1.0f : 0.0f,
            Career_Material__1_0_ = this.CareerMaterial ? 1.0f : 0.0f,
            Pre_requisite_Courses__1_0_ = this.PreRequisiteCourses ? 1.0f : 0.0f,
            Legal_Material__1_0_ = this.LegalMaterial ? 1.0f : 0.0f,
            Academic_Support_Material__1_0_ = this.AcademicSupportMaterial ? 1.0f : 0.0f,
            Services_Material__1_0_ = this.ServicesMaterial ? 1.0f : 0.0f,
            Digital_Platform_Material__1_0_ = this.DigitalPlatformMaterial ? 1.0f : 0.0f,
            Attendence = (float)this.Attendance,
            Family_Income = (float)this.FamilyIncome,
            Social_activity = (float)this.SocialActivity,
            Academic_Performance = (float)this.AcademicPerformance,
            Extra_Curricular = (float)this.ExtraCurricular,
            Content_Satisfaction = this.ContentSatisfaction,
            Age = this.Age,
            Date_of_Birth = this.DateOfBirth.ToString(),
            Ethnicity = this.Ethnicity,
            Gender = this.Gender,
            If_Other__Specify = this.IfOtherSpecify,
            Orientation_High_School_Level = this.OrientationHighSchoolLevel,
            Orientation_University_Level = this.OrientationUniversityLevel,
            Program_Satisfaction = this.ProgramSatisfaction,
            Studies_Job_Relation = this.StudiesJobRelation,
            Personal_Efforts = this.PersonalEfforts,
            Tutorial_Support = this.TutorialSupport ? "1" : "0",
            Parental_Support = this.ParentalSupport ? 1.0f : 0.0f,
            Thinking_of_Changing_Major = this.ThinkingOfChangingMajor ? 1.0f : 0.0f,
            Thinking_of_Transferring_Other_Uni = this.ThinkingOfTransferringOtherUni ? 1.0f : 0.0f
        };
    }
}