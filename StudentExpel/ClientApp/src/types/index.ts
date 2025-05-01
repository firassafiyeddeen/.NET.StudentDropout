interface StudentInfo {
    id: number;
    studentID: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    grades: number;
    attendance: number;
    familyIncome: number;
    socialActivity: number;
    academicPerformance:number;
    gender: string;
    extraCurricular: number;
    previousPerformance: string;
    distanceFromCampus: string;
    mentalHealthStatus: string;
}
interface Prediction {
    studentInfo: StudentInfo | null;
    expelled: string;
    score: number[];
    avg: AverageStudent;
    analize:LLMResponse;

}
interface LLMResponse {
    analyzedText: string;
    recommendations?: LLMRecomendation[];
}
interface LLMRecomendation{
    title: string;
    description: string;
    icon: string;
}
interface AverageStudent {
    gpa: number;
    extraCurricular: number;
    familyIncome: number;
    attendance: number;
    academicPerformance: number;
    socialActivity: number;
}