interface StudentInfo {
    id: number;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    grades: number;
    attendance: number;
    familyIncome: number;
    socialActivity: number;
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
}

interface AverageStudent {
    gpa: number;
    extraCurricular: number;
    familyIncome: number;
    attendance: number;
    mentalHealth: number;
    distanceFromCampus: number;
}