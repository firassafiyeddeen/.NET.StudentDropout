import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import Pagination from "@/components/custom/Pagination";
import { Link } from '@tanstack/react-router'

interface PredictionModalProps {
    predictions: Prediction[];
    file: File;
    onClose: () => void;
}

const PAGE_SIZE = 10;

const PredictionModal: React.FC<PredictionModalProps> = ({ predictions, onClose }) => {
    const [page, setPage] = useState(0);
    // const [loading, setLoading] = useState(false);
    
    const totalPages = Math.ceil(predictions.length / PAGE_SIZE);
    const currentPageData = predictions.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

    // const handleGenerateReport = async () => {
    //     setLoading(true);
    //     try {
    //         const response = await MlService.generateReport(file);
    //         downloadFile(response, "report.pdf");
    //     } catch (error) {
    //         console.error("Generate report error:", error);
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // const downloadFile = (data: BlobPart, filename: string) => {
    //     const pdfBlob = new Blob([data], { type: "application/pdf" });
    //     const blobUrl = window.URL.createObjectURL(pdfBlob);
    //     const link = document.createElement("a");
    //     link.href = blobUrl;
    //     link.setAttribute("download", filename);
    //     link.click();
    //     link.remove();
    //     URL.revokeObjectURL(blobUrl);
    // };

    const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);

    const handleSort = (key: string) => {
        let direction: "asc" | "desc" = "asc";
        if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key, direction });

        predictions.sort((a, b) => {
            let aValue = a.studentInfo ? a.studentInfo[key as keyof StudentInfo] : "";
            let bValue = b.studentInfo ? b.studentInfo[key as keyof StudentInfo] : "";
            if(key === "score"){
                aValue = a.score[1] || 0;
                bValue = b.score[1] || 0;
            }        

            if (aValue < bValue) return direction === "asc" ? -1 : 1;
            if (aValue > bValue) return direction === "asc" ? 1 : -1;
            return 0;
        });
    };

    return (
        <Dialog open onOpenChange={onClose}>
            <DialogContent className="w-160 !max-w-none">
                <DialogHeader>
                    <DialogTitle className="text-center">Prediction Results</DialogTitle>
                </DialogHeader>

                <ScrollArea>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead onClick={() => handleSort("firstName")} className="cursor-pointer ">
                                    First Name
                                    {sortConfig?.key === "firstName" && (
                                        <span className="ml-2">
                                            {sortConfig.direction === "asc" ? "▲" : "▼"}
                                        </span>
                                    )}         
                                </TableHead>
                                <TableHead onClick={() => handleSort("lastName")} className="cursor-pointer">
                                    Last Name      
                                    {sortConfig?.key === "lastName" && (
                                        <span className="ml-2">
                                            {sortConfig.direction === "asc" ? "▲" : "▼"}
                                        </span>
                                    )}                               
                                </TableHead>
                                <TableHead onClick={() => handleSort("dateOfBirth")} className="cursor-pointer">
                                    Date of Birth            
                                    {sortConfig?.key === "dateOfBirth" && (
                                        <span className="ml-2">
                                            {sortConfig.direction === "asc" ? "▲" : "▼"}
                                        </span>
                                    )}                  
                                </TableHead>
                                <TableHead onClick={() => handleSort("score")} className="cursor-pointer">
                                    Expelled
                                    {sortConfig?.key === "score" && (
                                        <span className="ml-2">
                                            {sortConfig.direction === "asc" ? "▲" : "▼"}
                                        </span>
                                    )}
                                </TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {currentPageData.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>{item.studentInfo?.firstName || "N/A"}</TableCell>
                                    <TableCell>{item.studentInfo?.lastName || "N/A"}</TableCell>
                                    <TableCell>{new Date(item.studentInfo?.dateOfBirth||"N/A").toLocaleDateString()}</TableCell>
                                    <TableCell>{(item.score[1] *100).toFixed(2)}%</TableCell>
                                    <TableCell>
                                        <Link to={`/profile/$index`} params={{ index: item.studentInfo?.id?.toString() || "unknown" }}>
                                            <Button>View Details</Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </ScrollArea>

                <div className="flex justify-between items-center mt-4">
                    <Pagination page={page} totalPages={totalPages} setPage={setPage} />
                    <div className="space-x-2">
                        {/* <Button onClick={handleGenerateReport} disabled={loading}>
                            {loading ? "Generating..." : "Download Report"}
                        </Button> */}
                        <Button variant="secondary" onClick={onClose}>
                            Close
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default PredictionModal;
