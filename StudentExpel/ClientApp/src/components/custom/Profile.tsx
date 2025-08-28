import React, { useState, useEffect, useCallback } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import * as echarts from 'echarts';
import { Route } from "@/routes/profile/$index.tsx";
import MlService from "@/API/MlService.ts";
import usePredictionStore from '@/stores/predictionStore';

const Profile: React.FC = () => {
    const predictions = usePredictionStore(state => state.predictions);
 
    const { index } = Route.useParams();
    const [prediction, setPrediction] = useState<Prediction | null>(null);
    const [stringifyPrediction, setStringifyPrediction] = useState('');
    const [loading, setLoading] = useState(true);
    const [loadingPdf, setLoadingPdf] = useState(false);
    
    console.log(prediction, 'prediction')
    const score = prediction?.score[0] ? prediction.score[0] * 100 : 0;

    const dropoutProbability = score.toFixed(2);

    const riskCategory = score > 70 ? 'High' : score > 30 ? 'Moderate' : score > 10 ? 'Low' : 'Very Low';

    const fetchPrediction = useCallback(async () => {
        if (!predictions) return;
        try {
            setLoading(true);
            const response = await MlService.predictOne(predictions, +index);
            setPrediction(response);
            setStringifyPrediction(JSON.stringify(response, null, 2));
            console.log(stringifyPrediction, 'stringifyPrediction');

        } catch (err) {
            console.error('Prediction fetch failed', err);
        } finally {
            setLoading(false);
        }
    }, [predictions, index]);
    useEffect(() => {
        // Expose a global function to set prediction from JSON
        (window as any).SetJsonPrediction = (json: string) => {
            try {
                const obj = JSON.parse(json);
                setPrediction(obj);
            } catch (err) {
                console.error('Invalid prediction JSON', err);
            }
        };
        // Cleanup global function on unmount
        return () => {
            delete (window as any).SetJsonPrediction;
        };
    }, []);
    const initRadarChart = useCallback(() => {
        const chartDom = document.getElementById('radar-chart');
        if (!chartDom || !prediction) return;
        const myChart = echarts.init(chartDom);

        const option = {
            animation: true,
            radar: {
                indicator: [
                    { name: 'Academic Satisfaction', max: 9 },
                    { name: 'Attendance', max: 100 },
                    { name: 'Financial Income', max: 3 },
                    { name: 'Social Activity', max: 13 },
                    { name: 'Academic Performance', max: 5 },
                    { name: 'University Support', max: 18 },
                ],
                splitArea: {
                    areaStyle: {
                        color: ['#FDFDFD', '#F4F0EF', '#EDEBE9'],
                        shadowColor: 'rgba(0,0,0,0.05)',
                        shadowBlur: 10,
                    }
                },

            },
            series: [
                {
                    type: 'radar',
                    data: [
                        {
                            value: [
                                prediction.studentInfo?.academicSatisfaction || 0,
                                prediction.studentInfo?.attendance! * 100 || 0,
                                getFamilyIncomeLevel(prediction.studentInfo?.familyIncome) || 0,
                                prediction.studentInfo?.socialActivity || 0,
                                prediction.studentInfo?.academicPerformance || 0,
                                prediction.studentInfo?.universitySupport || 0
                            ],
                            name: 'Student Parameters',
                            areaStyle: { color: 'rgba(255,140,0,0.3)' },
                            lineStyle: { color: '#FF8C00', width: 2 },
                            itemStyle: { color: '#FF8C00' }
                        },
                        {
                            value: [
                                prediction.avg.academicSatisfaction,
                                prediction.avg.attendance * 100,
                                getFamilyIncomeLevel(prediction.avg.familyIncome),
                                prediction.avg.socialActivity,
                                prediction.avg.academicPerformance,
                                prediction.avg.universitySupport
                                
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
                bottom: -3,
                itemGap: 20,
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
        return <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-b from-[#FFF0E5] to-[#FDFDFD]">
            <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#FF8C00]"></div>
                <div className="absolute inset-0 flex justify-center items-center">
                    <i className="fas fa-sync-alt text-[#FF8C00] text-2xl"></i>
                </div>
            </div>
            <p className="mt-6 text-xl font-semibold text-[#31475E]">Analyzing data and creating recommendations...</p>
        </div>;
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
        {
            name: "Academic Satisfaction",
            value: `${(Number(((prediction.studentInfo?.academicPerformance || 0.1) / 9).toFixed(2)) * 100).toFixed(2)}%`,
            status: prediction.studentInfo?.academicPerformance && prediction.studentInfo.academicPerformance < 3 ? "Critical" :
                (prediction.studentInfo?.academicPerformance ?? 0) <= 6 ? "High Risk" : "Low",
            icon: "fa-graduation-cap"
        },
        {
            name: "Attendance",
            value: prediction.studentInfo?.attendance ? `${prediction.studentInfo.attendance * 100}%` : 'N/A',
            status: prediction.studentInfo?.attendance && prediction.studentInfo.attendance < 0.5 ? "Critical" :
                (prediction.studentInfo?.attendance ?? 0) < 0.75 ? "High Risk" : "Low",
            icon: "fa-calendar-check"
        },
        {
            name: "Financial Income",
            value: getFamilyIncomeLevel(prediction.studentInfo?.familyIncome) === 1 ? 'Low' :
                getFamilyIncomeLevel(prediction.studentInfo?.familyIncome) === 2 ? 'Medium' :
                    getFamilyIncomeLevel(prediction.studentInfo?.familyIncome) === 3 ? 'High' : '0/3',
            status: getFamilyIncomeLevel(prediction.studentInfo?.familyIncome) === 1 ? "Critical" :
                getFamilyIncomeLevel(prediction.studentInfo?.familyIncome) === 2 ? "High Risk" : "Low",
            icon: "fa-money-bill-wave"
        },
        {
            name: "Social Activity",
            value: prediction.studentInfo?.socialActivity ? `${prediction.studentInfo.socialActivity}/10` : '0',
            status: prediction.studentInfo?.socialActivity && prediction.studentInfo.socialActivity < 4 ? "Critical" :
                (prediction.studentInfo?.socialActivity ?? 0) < 7 ? "High Risk" : "Low",
            icon: "fa-users"
        },
        {
            name: "Academic Performance",
            value: prediction.studentInfo?.academicPerformance ? `${prediction.studentInfo.academicPerformance}/5` : '0/5',
            status: prediction.studentInfo?.academicPerformance && prediction.studentInfo.academicPerformance < 2 ? "Critical" :
                (prediction.studentInfo?.academicPerformance ?? 0) < 4 ? "High Risk" : "Low",
            icon: "fa-chart-bar"
        },
        {
            name: "University Support",
            value: `${(Number(((prediction.studentInfo?.universitySupport || 1)/18).toFixed(2)) * 100).toFixed(2)}%`,
            status: prediction.studentInfo?.universitySupport && prediction.studentInfo.universitySupport < 6 ? "Critical" :
                (prediction.studentInfo?.universitySupport ?? 0) < 12 ? "High Risk" : "Low",
            icon: "fa-building-columns"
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
        <div id='pdfsection' className="min-h-screen bg-[#FDFDFD] text-[#31475E]">

            <div className="container mx-auto max-w-[1440px] py-8 px-6">
                {/* Header Section */}
                <div className="mb-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">{prediction?.studentInfo?.firstName} {prediction?.studentInfo?.lastName}</h1>
                            <p className="text-gray-500 font-mono">ID: {prediction?.studentInfo?.studentID}</p>
                        </div>
                        <div>
                            <Button
                                className="h-7.5 px-4 py-1 mr-3 bg-[#31475E] hover:bg-[#31475E]/90 text-white !rounded-button whitespace-nowrap cursor-pointer print:hidden"
                                onClick={() => window.history.back()}
                            >
                                <i className="fas fa-arrow-left mr-2"></i> Back
                            </Button>
                            <Button
                                className={`bg-[#FF8C00] h-7.5 px-4 py-1 mr-3 hover:bg !rounded-button whitespace-nowrap cursor-pointer print:hidden`}
                                disabled={loadingPdf}
                                onClick={async () => {
                                    setLoadingPdf(true);
                                    try {
                                        const pdfBlob = await MlService.GeneratePdf(stringifyPrediction);
                                        const url = window.URL.createObjectURL(pdfBlob);
                                        const link = document.createElement('a');
                                        link.href = url;
                                        link.setAttribute('download', `Student_${prediction?.studentInfo?.studentID || 'Report'}.pdf`);
                                        document.body.appendChild(link);
                                        link.click();
                                        link.parentNode?.removeChild(link);
                                        window.URL.revokeObjectURL(url);
                                    } catch (error) {
                                        console.error("Error generating PDF:", error);
                                    } finally {
                                        setLoadingPdf(false);
                                    }
                                }}>
                                {loadingPdf ? (
                                     <i className="fas fa-spinner fa-spin mr-2"></i>
                                ) : (
                                    <i className="fas fa-download mr-2"></i>
                                )}
                                Download as PDF
                            </Button>
                            <Badge className={`text-sm py-1 px-4 ${getRiskBadgeStyle(riskCategory)} !rounded-button`}>
                                {riskCategory} Risk
                            </Badge>
                        </div>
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
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-2 mb-8">
                    {/* Analysis Column */}
                    <div className="lg:col-span-3" style={{ pageBreakAfter: 'always' }}>
                        <Card className="p-6 bg-[#F4F0EF] border-none shadow-sm h-full">
                            <h2 className="text-xl font-semibold mb-4">Risk Analysis</h2>
                            <div className="space-y-4">
                                <p>
                                    {prediction?.analize?.analyzedText || "No analysis available."}
                                </p>
                            </div>
                        </Card>
                    </div>

                    {/* Radar Chart Column */}
                    <div className='lg:col-span-2' style={{ pageBreakAfter: 'always' }}>
                        <Card className="p-4 bg-[#F4F0EF] border-none shadow-sm h-full">
                            <h2 className="text-xl font-semibold">Parameter Visualization</h2>
                            <div id="radar-chart" className="w-full h-[390px]"></div>
                        </Card>
                    </div>
                </div>

                {/* Critical Factors Section */}
                <div className="mb-8" style={{ pageBreakAfter: 'always' }}>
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
                {/* Top Factors by StudentSection */}
                <div className="mb-8" style={{ pageBreakAfter: 'always' }}>
                    <Card className="p-6 bg-white border border-[#EDEBE9] shadow-sm">
                        <h2 className="text-xl font-semibold mb-4">Top Factors by Student</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {criticalFactors
                                .sort((a, b) => {
                                    const statusPriority = { Critical: 3, "High Risk": 2, Low: 1 };
                                    return (statusPriority[b.status as keyof typeof statusPriority] || 0) - (statusPriority[a.status as keyof typeof statusPriority] || 0);
                                })
                                .slice(0, 3)
                                .map((factor, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center p-3 rounded-lg hover:bg-[#FFF0E5] transition-colors cursor-pointer"
                                    >
                                        <div
                                            className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${factor.status === "Critical"
                                                ? "bg-[#FF8C00]/10 text-[#FF8C00]"
                                                : factor.status === "High Risk"
                                                    ? "bg-[#EBA44E]/10 text-[#EBA44E]"
                                                    : "bg-[#02AB82]/10 text-[#02AB82]"
                                                }`}
                                        >
                                            <i className={`fas ${factor.icon}`}></i>
                                        </div>
                                        <div>
                                            <h3 className="font-medium">{factor.name}</h3>
                                            <div className="flex items-center">
                                                <span className="text-sm text-gray-600 mr-2">{factor.value}</span>
                                                <Badge
                                                    className={`text-xs ${factor.status === "Critical"
                                                        ? "bg-[#FF8C00]/20 text-[#FF8C00]"
                                                        : factor.status === "High Risk"
                                                            ? "bg-[#EBA44E]/20 text-[#EBA44E]"
                                                            : "bg-[#02AB82]/20 text-[#02AB82]"
                                                        } !rounded-button whitespace-nowrap`}
                                                >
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
                <Card className="p-6 bg-[#F4F0EF] border-none shadow-sm mb-8" style={{ pageBreakAfter: 'always' }}>
                    <h2 className="text-xl font-semibold mb-4">Recommendations</h2>
                    <p className="mb-6">
                        Based on the student's profile following interventions are recommended:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {prediction.analize.recommendations && prediction.analize.recommendations.map((rec, index) => (
                            <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-[#EDEBE9]">
                                <div className="grid grid-cols-12">
                                    <div className="col-span-1 w-10 h-10 rounded-full bg-[#FFF0E5] flex items-center justify-center">
                                        <i className={`fas ${rec.icon} text-[#FF8C00]`}></i>
                                    </div>
                                    <div className='col-span-11' >
                                        <h3 className="font-semibold mb-1">{rec.title}</h3>
                                        <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                                        <Button variant="outline" className="text-xs px-3 py-1 h-auto !rounded-button whitespace-nowrap cursor-pointer print:hidden">
                                            Implement <i className="fas fa-arrow-right ml-1"></i>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 bg-white rounded-lg p-4 border border-[#EDEBE9] print:hidden">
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
                        <Button className="bg-[#31475E] hover:bg-[#31475E]/90 !rounded-button whitespace-nowrap cursor-pointer print:hidden">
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