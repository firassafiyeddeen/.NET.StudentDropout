import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import Pagination from "@/components/custom/Pagination";
import { Link } from "@tanstack/react-router";

interface PredictionModalProps {
    predictions: Prediction[];
    onClose: () => void;
}

const PAGE_SIZE = 10;

const PredictionCard: React.FC<PredictionModalProps> = ({ predictions, onClose }) => {
    const [page, setPage] = useState(0);
    const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);

    const totalPages = Math.ceil(predictions.length / PAGE_SIZE);
    const currentPageData = predictions.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

    const handleSort = (key: string) => {
        let direction: "asc" | "desc" = "asc";
        if (sortConfig?.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key, direction });

        predictions.sort((a, b) => {
            let aValue = a.studentInfo?.[key as keyof StudentInfo] || "";
            let bValue = b.studentInfo?.[key as keyof StudentInfo] || "";

            if (key === "score") {
                aValue = a.score[0] || 0;
                bValue = b.score[0] || 0;
            }

            if (aValue < bValue) return direction === "asc" ? -1 : 1;
            if (aValue > bValue) return direction === "asc" ? 1 : -1;
            return 0;
        });
    };

    return (
        <section className="bg-white p-4 rounded-2xl shadow-xl w-full max-w-6xl mx-auto mt-3 border">
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Prediction Results</h2>
            </div>
            <ScrollArea className="max-h-[500px]">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-gray-100 text-sm text-gray-700">
                            <TableHead className="cursor-pointer w-40" onClick={() => handleSort("studentID")}>Id{sortConfig?.key === "studentID" && (sortConfig.direction === "asc" ? "▲" : "▼")}</TableHead>
                            <TableHead className="cursor-pointer w-40" onClick={() => handleSort("firstName")}>
                                First Name {sortConfig?.key === "firstName" && (sortConfig.direction === "asc" ? "▲" : "▼")}
                            </TableHead>
                            <TableHead className="cursor-pointer w-40" onClick={() => handleSort("lastName")}>Last Name  {sortConfig?.key === "lastName" && (sortConfig.direction === "asc" ? "▲" : "▼")} </TableHead>
                            <TableHead className="cursor-pointer w-40" onClick={() => handleSort("dateOfBirth")}>Date of Birth  {sortConfig?.key === "dateOfBirth" && (sortConfig.direction === "asc" ? "▲" : "▼")}</TableHead>
                            <TableHead className="cursor-pointer w-40 text-center" onClick={() => handleSort("score")}>Drop-out  {sortConfig?.key === "score" && (sortConfig.direction === "asc" ? "▲" : "▼")}</TableHead>
                            <TableHead className="text-center">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {currentPageData.map((item, idx) => (
                            <TableRow key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                                <TableCell className="font-medium text-gray-800">{item.studentInfo?.studentID}</TableCell>
                                <TableCell>{item.studentInfo?.firstName}</TableCell>
                                <TableCell>{item.studentInfo?.lastName}</TableCell>
                                <TableCell>{item.studentInfo?.dateOfBirth ? new Date(item.studentInfo.dateOfBirth).toLocaleDateString() : "N/A"}</TableCell>
                                <TableCell className="text-center">
                                    <span
                                        className={`text-xs font-semibold px-2 py-1 rounded-full ${item.score[0] > 0.5
                                                ? "bg-red-100 text-red-600"
                                                : item.score[0] > 0.2
                                                    ? "bg-yellow-100 text-yellow-700"
                                                    : "bg-green-100 text-green-700"
                                            }`}
                                    >
                                        {(item.score[0] * 100).toFixed(2)}%
                                    </span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <Link to={`/profile/$index`} params={{ index: item.studentInfo?.id?.toString() ?? '0' }}>
                                        <Button variant="ghost" className="hover:bg-blue-100 text-blue-600 text-sm px-3 py-1">
                                            View
                                        </Button>
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

            </ScrollArea>

            <div className="flex justify-between items-center mt-20">
                <Pagination page={page} totalPages={totalPages} setPage={setPage} />
                <Button variant="secondary" onClick={onClose}>
                    Close
                </Button>
            </div>
        </section>
    );
};

export default PredictionCard;
