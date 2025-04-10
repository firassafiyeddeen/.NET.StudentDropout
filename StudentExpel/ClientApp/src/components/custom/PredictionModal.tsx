import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import MlService from "../../API/MlService";
import Pagination from "@/components/custom/Pagination";
import { Link } from '@tanstack/react-router'

interface Prediction {
    id: number,
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    expelled: string;
    score: number[];
}

interface PredictionModalProps {
    predictions: Prediction[];
    file: File;
    onClose: () => void;
}

const PAGE_SIZE = 10;

const PredictionModal: React.FC<PredictionModalProps> = ({ predictions, file, onClose }) => {
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(false);
    
    const totalPages = Math.ceil(predictions.length / PAGE_SIZE);
    const currentPageData = predictions.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

    const handleGenerateReport = async () => {
        setLoading(true);
        try {
            const response = await MlService.generateReport(file);
            downloadFile(response.data, "report.pdf");
        } catch (error) {
            console.error("Generate report error:", error);
        } finally {
            setLoading(false);
        }
    };

    const downloadFile = (data: BlobPart, filename: string) => {
        const pdfBlob = new Blob([data], { type: "application/pdf" });
        const blobUrl = window.URL.createObjectURL(pdfBlob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.setAttribute("download", filename);
        link.click();
        link.remove();
        URL.revokeObjectURL(blobUrl);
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
                                <TableHead>First Name</TableHead>
                                <TableHead>Last Name</TableHead>
                                <TableHead>Date of Birth</TableHead>
                                <TableHead>Expelled</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {currentPageData.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>{item.firstName}</TableCell>
                                    <TableCell>{item.lastName}</TableCell>
                                    <TableCell>{new Date(item.dateOfBirth).toLocaleDateString()}</TableCell>
                                    <TableCell>{item.expelled}</TableCell>
                                    <TableCell>
                                        <Link to={`/profile/${item.id}`}>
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
                        <Button onClick={handleGenerateReport} disabled={loading}>
                            {loading ? "Generating..." : "Download Report"}
                        </Button>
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
