import React, { useState, useEffect, useCallback } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import * as echarts from 'echarts';
import { Route } from "@/routes/profile/$index.tsx";
import { useFileStore } from "@/stores/fileStore.ts";
import MlService from "@/API/MlService.ts";

const Profile: React.FC = () => {
    const { index } = Route.useParams();
    const file = useFileStore(state => state.file);

    const [prediction, setPrediction] = useState<Prediction | null>(null);
    const [loading, setLoading] = useState(true);

    const score = prediction?.score[1] ? prediction.score[1] * 100 : 0;

    const dropoutProbability = score.toFixed(1);

    const riskCategory = score > 70 ? 'High' : score > 30 ? 'Moderate' : score > 10 ? 'Low' : 'Very Low';

    const fetchPrediction = useCallback(async () => {
        if (!file) return;
        try {
            setLoading(true);
            const response = await MlService.predictOne(file, +index);
            setPrediction(response);


        } catch (err) {
            console.error('Prediction fetch failed', err);
        } finally {
            setLoading(false);
            console.log(prediction)
        }
    }, [file, index]);

    const initRadarChart = useCallback(() => {
        const chartDom = document.getElementById('radar-chart');
        if (!chartDom || !prediction) return;
        const myChart = echarts.init(chartDom);

        const option = {
            animation: false,
            radar: {
                indicator: [
                    { name: 'GPA', max: 4 },
                    { name: 'Attendance', max: 100 },
                    { name: 'Family Income', max: 3 },
                    { name: 'Mental Health', max: 3 },
                    { name: 'Distance from Campus', max: 3 },
                    { name: 'Extracurricular', max: 5 },
                ],
                splitArea: {
                    areaStyle: {
                        color: ['#FDFDFD', '#F4F0EF', '#EDEBE9'],
                        shadowColor: 'rgba(0,0,0,0.05)',
                        shadowBlur: 10,
                    }
                }
            },
            series: [
                {
                    type: 'radar',
                    data: [
                        {
                            value: [
                                prediction.studentInfo?.grades || 0,
                                prediction.studentInfo?.attendance! * 100 || 0,
                                getFamilyIncomeLevel(prediction.studentInfo?.familyIncome) || 0,
                                prediction.studentInfo?.mentalHealthStatus || 2,
                                prediction.studentInfo?.distanceFromCampus || 2,
                                prediction.studentInfo?.extraCurricular || 2
                            ],
                            name: 'Student Parameters',
                            areaStyle: { color: 'rgba(255,140,0,0.3)' },
                            lineStyle: { color: '#FF8C00', width: 2 },
                            itemStyle: { color: '#FF8C00' }
                        },
                        {
                            value: [
                                prediction.avg.gpa,
                                prediction.avg.attendance *100,
                                getFamilyIncomeLevel(prediction.avg.familyIncome),
                                prediction.avg.mentalHealth,
                                prediction.avg.distanceFromCampus,
                                prediction.avg.extraCurricular
                            ],
                            name: 'Average Student',
                            lineStyle: { color: '#02AB82', width: 1, type: 'dashed' },
                            itemStyle: { color: '#02AB82' }
                        }
                    ]
                }
            ],
            tooltip: { trigger: 'item' },
            legend: {
                data: ['Student Parameters', 'Average Student'],
                bottom: 0,
                itemGap: 40
            }
        };

        myChart.setOption(option);
        // Handle resize
        window.addEventListener('resize', () => {
            myChart.resize();
        });

        return () => {
            window.removeEventListener('resize', () => {
                myChart.resize();
            });
            myChart.dispose();
        };
    }, [prediction]);

    useEffect(() => {
        fetchPrediction();
    }, [fetchPrediction]);

    useEffect(() => {
        const cleanup = initRadarChart();
        return cleanup;
    }, [initRadarChart]);

    if (loading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    if (!prediction) {

        return <div className="flex justify-center items-center h-screen text-red-500">Prediction data not available.</div>;
    }
    function getFamilyIncomeLevel(familyIncome: number | null | undefined): number {
        if (!familyIncome) return 0;
        return familyIncome < 30000 ? 1 : familyIncome < 85000 ? 2 : 3;
    }
    // Critical factors
    const criticalFactors = [
        { name: "GPA", value: `${prediction.studentInfo?.grades || 1}/4.0`, status: "Critical", icon: "fa-graduation-cap" },
        { name: "Attendance", value: prediction.studentInfo?.attendance ? `${prediction.studentInfo.attendance * 100}%` : 'N/A', status: "Critical", icon: "fa-calendar-check" },
        {
            name: "Family Income", value: getFamilyIncomeLevel(prediction.studentInfo?.familyIncome) === 1 ? 'Low' :
                getFamilyIncomeLevel(prediction.studentInfo?.familyIncome) === 2 ? 'Medium' :
                    getFamilyIncomeLevel(prediction.studentInfo?.familyIncome) === 3 ? 'High' : 'N/A', status: "High Risk", icon: "fa-money-bill-wave"
        },
        { name: "Mental Health", value: "Concerning", status: "High Risk", icon: "fa-brain" },
        { name: "Distance from Campus", value: "Far (25 miles)", status: "Medium Risk", icon: "fa-route" },
    ];

    // Recommendations
    const recommendations = [
        {
            title: "Academic Support",
            description: "Schedule weekly tutoring sessions to improve academic performance in core subjects.",
            icon: "fa-book",
        },
        {
            title: "Attendance Monitoring",
            description: "Implement daily check-ins with academic advisor to track and improve attendance.",
            icon: "fa-calendar-check",
        },
        {
            title: "Financial Aid Review",
            description: "Conduct comprehensive financial aid review to identify additional support opportunities.",
            icon: "fa-hand-holding-usd",
        },
        {
            title: "Mental Health Support",
            description: "Connect with campus counseling services for regular mental health check-ins.",
            icon: "fa-heart",
        },
    ];

    const getRiskBadgeStyle = (category: string) =>
    ({
        High: 'bg-[#FF8C00] text-white',
        Moderate: 'bg-[#EBA44E] text-white',
        Low: 'bg-[#02AB82] text-white',
        'Very Low': 'bg-gray-500 text-white'
    }[category] || 'bg-gray-400 text-white');

    const getRiskProgressColor = (probability: number) =>
        probability >= 70 ? 'bg-gradient-to-r from-[#FF8C00] to-[#FF5C00]' :
            probability >= 40 ? 'bg-gradient-to-r from-[#EBA44E] to-[#F0B86C]' :
                'bg-gradient-to-r from-[#02AB82] to-[#04D8A2]';

    return (
        <div className="min-h-screen bg-[#FDFDFD] text-[#31475E]">
            <div className="container mx-auto max-w-[1440px] py-8 px-6">
                {/* Header Section */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">{prediction?.studentInfo?.firstName} {prediction?.studentInfo?.lastName}</h1>
                            <p className="text-gray-500 font-mono">ID: {prediction?.studentInfo?.id}</p>
                        </div>
                        <Badge className={`text-sm py-1 px-4 ${getRiskBadgeStyle(riskCategory)} !rounded-button`}>
                            {riskCategory} Risk
                        </Badge>
                    </div>

                    <Card className="p-6 bg-[#F4F0EF] border-none shadow-sm">
                        <div className="mb-2 flex justify-between items-center">
                            <h2 className="text-xl font-semibold">Dropout Probability</h2>
                            <span className="text-2xl font-bold">{dropoutProbability}%</span>
                        </div>
                        <Progress
                            value={score}
                            className={`h-4 ${getRiskProgressColor(score)}`}
                        />
                    </Card>
                </div>

                {/* Main Content Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Analysis Column */}
                    <div className="lg:col-span-2">
                        <Card className="p-6 bg-[#F4F0EF] border-none shadow-sm h-full">
                            <h2 className="text-xl font-semibold mb-4">Risk Analysis</h2>
                            <div className="space-y-4">
                                <p>
                                    {prediction?.studentInfo?.firstName} {prediction?.studentInfo?.lastName} is currently classified as a <strong>high-risk student</strong> with a 78% probability of dropping out before graduation. This assessment is based on several critical factors in his academic and personal profile.
                                </p>
                                <p>
                                    The most concerning indicator is his <strong>low GPA of 2.1</strong>, which falls significantly below the department average of 3.2. This suggests ongoing academic difficulties that may be compounding over time. Additionally, his <strong>attendance rate of 65%</strong> indicates inconsistent engagement with coursework, which strongly correlates with poor academic outcomes.
                                </p>
                                <p>
                                    James's <strong>low family income status</strong> may be contributing to financial stress, potentially necessitating employment that competes with study time. The <strong>considerable distance from campus</strong> (25 miles) likely exacerbates attendance issues and reduces access to on-campus resources and support systems.
                                </p>
                                <p>
                                    Recent assessments have also flagged <strong>concerning mental health indicators</strong>, which may be both a cause and effect of academic struggles. Without intervention, these compounding factors create a high-risk profile requiring immediate support strategies.
                                </p>
                            </div>
                        </Card>
                    </div>

                    {/* Radar Chart Column */}
                    <div>
                        <Card className="p-6 bg-[#F4F0EF] border-none shadow-sm h-full">
                            <h2 className="text-xl font-semibold mb-4">Parameter Visualization</h2>
                            <div id="radar-chart" className="w-full h-[350px]"></div>
                        </Card>
                    </div>
                </div>

                {/* Critical Factors Section */}
                <div className="mb-8">
                    <Card className="p-6 bg-white border border-[#EDEBE9] shadow-sm">
                        <h2 className="text-xl font-semibold mb-4">Top Critical Factors</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {criticalFactors.map((factor, index) => (
                                <div
                                    key={index}
                                    className="flex items-center p-3 rounded-lg hover:bg-[#FFF0E5] transition-colors cursor-pointer"
                                >
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${factor.status === 'Critical' ? 'bg-[#FF8C00]/10 text-[#FF8C00]' :
                                        factor.status === 'High Risk' ? 'bg-[#EBA44E]/10 text-[#EBA44E]' :
                                            'bg-[#02AB82]/10 text-[#02AB82]'
                                        }`}>
                                        <i className={`fas ${factor.icon}`}></i>
                                    </div>
                                    <div>
                                        <h3 className="font-medium">{factor.name}</h3>
                                        <div className="flex items-center">
                                            <span className="text-sm text-gray-600 mr-2">{factor.value}</span>
                                            <Badge className={`text-xs ${factor.status === 'Critical' ? 'bg-[#FF8C00]/20 text-[#FF8C00]' :
                                                factor.status === 'High Risk' ? 'bg-[#EBA44E]/20 text-[#EBA44E]' :
                                                    'bg-[#02AB82]/20 text-[#02AB82]'
                                                } !rounded-button whitespace-nowrap`}>
                                                {factor.status}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Recommendations Section */}
                <Card className="p-6 bg-[#F4F0EF] border-none shadow-sm mb-8">
                    <h2 className="text-xl font-semibold mb-4">Recommendations</h2>
                    <p className="mb-6">
                        Based on the student's profile, the most influential risk factors are <strong>low GPA</strong>, <strong>poor attendance</strong>, and <strong>financial constraints</strong>. The following interventions are recommended:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {recommendations.map((rec, index) => (
                            <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-[#EDEBE9]">
                                <div className="flex items-start">
                                    <div className="w-10 h-10 rounded-full bg-[#FFF0E5] flex items-center justify-center mr-3">
                                        <i className={`fas ${rec.icon} text-[#FF8C00]`}></i>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-1">{rec.title}</h3>
                                        <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                                        <Button variant="outline" className="text-xs px-3 py-1 h-auto !rounded-button whitespace-nowrap cursor-pointer">
                                            Implement <i className="fas fa-arrow-right ml-1"></i>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 bg-white rounded-lg p-4 border border-[#EDEBE9]">
                        <h3 className="font-semibold mb-2">Support Team Assignment</h3>
                        <div className="flex flex-wrap gap-3">
                            <Button className="bg-[#31475E] hover:bg-[#31475E]/90 !rounded-button whitespace-nowrap cursor-pointer">
                                <i className="fas fa-user-plus mr-2"></i> Assign Academic Advisor
                            </Button>
                            <Button className="bg-[#EBA44E] hover:bg-[#EBA44E]/90 !rounded-button whitespace-nowrap cursor-pointer">
                                <i className="fas fa-comments mr-2"></i> Schedule Counseling
                            </Button>
                            <Button className="bg-[#02AB82] hover:bg-[#02AB82]/90 !rounded-button whitespace-nowrap cursor-pointer">
                                <i className="fas fa-file-alt mr-2"></i> Generate Support Plan
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* Action History */}
                <Card className="p-6 bg-white border border-[#EDEBE9] shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold">Intervention History</h2>
                        <Button className="bg-[#31475E] hover:bg-[#31475E]/90 !rounded-button whitespace-nowrap cursor-pointer">
                            <i className="fas fa-plus mr-2"></i> Add New Action
                        </Button>
                    </div>

                    <ScrollArea className="h-[200px]">
                        <div className="space-y-4">
                            <div className="border-l-4 border-[#02AB82] pl-4 py-1">
                                <div className="flex justify-between">
                                    <h3 className="font-medium">Financial Aid Application Assistance</h3>
                                    <span className="text-sm text-gray-500">April 3, 2025</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">Helped student complete application for emergency financial aid. Status: Pending approval.</p>
                            </div>

                            <div className="border-l-4 border-[#EBA44E] pl-4 py-1">
                                <div className="flex justify-between">
                                    <h3 className="font-medium">Initial Academic Counseling Session</h3>
                                    <span className="text-sm text-gray-500">March 28, 2025</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">Discussed academic challenges and created preliminary study plan. Follow-up scheduled for April 10.</p>
                            </div>

                            <div className="border-l-4 border-[#FF8C00] pl-4 py-1">
                                <div className="flex justify-between">
                                    <h3 className="font-medium">Risk Assessment Completed</h3>
                                    <span className="text-sm text-gray-500">March 15, 2025</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">Initial assessment identified high dropout risk. Flagged for immediate intervention program.</p>
                            </div>
                        </div>
                    </ScrollArea>
                </Card>
            </div>
        </div>
    );
};

export default Profile;