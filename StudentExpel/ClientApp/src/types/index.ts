interface StudentInfo {
    id: number;
    studentID: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    attendance: number;
    familyIncome: number;
    socialActivity: number;
    academicPerformance:number;
    academicSatisfaction: number;
    universitySupport: number;
    gender: string;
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
interface PredictionWrapper {
    predictionString:string;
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
    academicSatisfaction: number;
    universitySupport: number;
    familyIncome: number;
    attendance: number;
    academicPerformance: number;
    socialActivity: number;
}