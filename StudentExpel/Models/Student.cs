using System.Globalization;
using static MLStudentExpelModel;

namespace WebApp1.Models;

public sealed record Student
{
    private int BoolToInt(bool val)
    {
        return val ? 1 : 0;
    }
    public Student(double academicPerformance, int socialActivity)
    {
        _academicPermormance = academicPerformance;
        _socialActivity = socialActivity;
    }
    public int Id { get; init; }
    public string FirstName => RandomNames.Names[Id].FirstName;
    public string LastName => RandomNames.Names[Id].LastName;
    public double AcademicSatisfaction => Math.Round((ProgramSatisfaction + ContentSatisfaction + StudiesJobRelation) / 3, 2);
    public double UniversitySupport => (BoolToInt(AdmissionSupport)
        + BoolToInt(FinancialSupport)
        + BoolToInt(LegalAssistance)
        + BoolToInt(AcademicSupport)
        + BoolToInt(PsychologicalSupport)
        + BoolToInt(CareerSupport)
        + BoolToInt(ITSupport)
        + BoolToInt(InternationalOffice)
        + BoolToInt(Mentorship)
        + BoolToInt(StudentCouncil)
        + BoolToInt(ComplaintsFramework)
        + BoolToInt(ResolutionFramework)
        + ResolvedUnresolvedComplaints
        + BoolToInt(CommunicationSystem)
        + BoolToInt(OrientationMaterial)
        + OrientationUniversityLevel
        ) / 16;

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
    public bool ProfessionalExperience { get; init; }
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
    public int SocialActivity => (_socialActivity + ExtraCurricular) / 2;
    private readonly int _socialActivity;
    public double AcademicPerformance => Math.Round((_academicPermormance + Grades) / 2, 2);
    private readonly double _academicPermormance;
    public int ExtraCurricular { get; init; }
    public double DistanceFromCampus { get; set; } = Math.Round(new Random().NextDouble() * (3.0 - 2) + 2, 2);
    public double MentalHealth { get; set; } = Math.Round(new Random().NextDouble() * (3.0 - 1.3) + 1.3, 2);
    public float OrientationHighSchoolLevel { get; private set; }
    public float OrientationUniversityLevel { get; private set; }
    public float ProgramSatisfaction { get; private set; }
    public float ContentSatisfaction { get; private set; }
    public float StudiesJobRelation { get; private set; }
    public float PersonalEfforts { get; private set; }
    public float TutorialSupport { get; private set; }
    public bool ParentalSupport { get; private set; }
    public bool ThinkingOfChangingMajor { get; private set; }
    public bool ThinkingOfTransferringOtherUni { get; private set; }
    public string DroppingOut { get; init; }

    public static Student FromCsv(string[] values, int index)
    {
        // Helper method to clean and parse decimal values
        static double ParseDecimal(string value)
        {
            return double.Parse(value.Trim('"').Replace(",", "."), CultureInfo.InvariantCulture);
        }

        return new Student(
            academicPerformance: ParseDecimal(values[52]),
            socialActivity: int.Parse(values[51])
            )
        {
            Id = index,
            StudentID = values[0],
            DateOfBirth = DateTime.ParseExact(values[1], "yyyy-MM-dd HH:mm:ss", CultureInfo.InvariantCulture),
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
            ProfessionalExperience = values[14] == "1",
            FirstYearGeneration = values[15] == "1",
            CalendarSchedule = values[16] == "1",
            ProgramStructure = values[17],
            StudentsPerClass = int.Parse(values[18]),
            CourseEvaluation = values[19] == "1",
            TeacherEvaluation = values[20] == "1",
            Grades = ParseDecimal(values[21]),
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
            ResolvedUnresolvedComplaints = ParseDecimal(values[36]),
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
            Attendance = ParseDecimal(values[49]),
            FamilyIncome = double.Parse(values[50]),
            ExtraCurricular = int.Parse(values[53]),
            OrientationHighSchoolLevel = float.Parse(values[54]),
            OrientationUniversityLevel = float.Parse(values[55]),
            ProgramSatisfaction = float.Parse(values[56]),
            ContentSatisfaction = float.Parse(values[57]),
            StudiesJobRelation = float.Parse(values[58]),
            PersonalEfforts = float.Parse(values[59]),
            TutorialSupport = float.Parse(values[60]),
            ParentalSupport = values[61] == "1",
            ThinkingOfChangingMajor = values[62] == "1",
            ThinkingOfTransferringOtherUni = values[63] == "1"
        };
    }
    public ModelInput ToModelInput()
    {
        return new ModelInput
        {
            Professional_Experience = this.ProfessionalExperience,
            _1st_Year_Generation__1_0_ = this.FirstYearGeneration,
            Calendar_Schedule__1_0_ = this.CalendarSchedule,
            Program_Structure__Enrollment_ = this.ProgramStructure,
            Students_per_Class = this.StudentsPerClass,
            Course_Evaluation__1_0_ = this.CourseEvaluation,
            Teacher_Evaluation__1_0_ = this.TeacherEvaluation,
            Grades__via_Student_ID_ = (float)this.Grades,
            Org_Chart__1_0_ = this.OrgChart,
            Admission_Support__1_0_ = this.AdmissionSupport,
            Financial_Support__1_0_ = this.FinancialSupport,
            Legal_Assistance__1_0_ = this.LegalAssistance,
            Academic_Support__1_0_ = this.AcademicSupport,
            Psychological_Support__1_0_ = this.PsychologicalSupport,
            Career_Support__1_0_ = this.CareerSupport,
            IT_Support__1_0_ = this.ITSupport,
            International_Office__1_0_ = this.InternationalOffice,
            Mentorship__1_0_ = this.Mentorship,
            Student_Life_Coord___1_0_ = this.StudentLifeCoord,
            Student_Council__1_0_ = this.StudentCouncil,
            Complaints_Framework__1_0_ = this.ComplaintsFramework,
            Resolution_Framework__1_0_ = this.ResolutionFramework,
            ___Resolved_Unresolved_Complaints = (float)this.ResolvedUnresolvedComplaints,
            Info_System__1_0_ = this.InfoSystem,
            Withdrawal_System__1_0_ = this.WithdrawalSystem,
            Dropout_System__1_0_ = this.DropoutSystem,
            Communication_System__1_0_ = this.CommunicationSystem,
            Late_Payment_per_Student_Code__1_0_ = this.LatePaymentPerStudentCode,
            Orientation_Material__1_0_ = this.OrientationMaterial,
            Career_Material__1_0_ = this.CareerMaterial,
            Pre_requisite_Courses__1_0_ = this.PreRequisiteCourses,
            Legal_Material__1_0_ = this.LegalMaterial,
            Academic_Support_Material__1_0_ = this.AcademicSupportMaterial,
            Services_Material__1_0_ = this.ServicesMaterial,
            Digital_Platform_Material__1_0_ = this.DigitalPlatformMaterial,
            Attendance = (float)this.Attendance,
            Family_Income = (float)this.FamilyIncome,
            Social_activity = (float)this._socialActivity,
            Academic_Performance = (float)this._academicPermormance,
            Extra_Curricular = (float)this.ExtraCurricular,
            Content_Satisfaction = this.ContentSatisfaction,
            Orientation_High_School_Level = this.OrientationHighSchoolLevel,
            Orientation_University_Level = this.OrientationUniversityLevel,
            Program_Satisfaction = this.ProgramSatisfaction,
            Studies_Job_Relation = this.StudiesJobRelation,
            Personal_Efforts = this.PersonalEfforts,
            Tutorial_Support = this.TutorialSupport,
            Parental_Support = this.ParentalSupport ? 1.0f : 0.0f,
            Thinking_of_Changing_Major = this.ThinkingOfChangingMajor ? 1.0f : 0.0f,
            Thinking_of_Transferring_Other_Uni = this.ThinkingOfTransferringOtherUni ? 1.0f : 0.0f
        };
    }
}