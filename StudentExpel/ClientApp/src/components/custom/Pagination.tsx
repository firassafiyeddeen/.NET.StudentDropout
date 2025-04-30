import React from 'react';
import { Button } from "@/components/ui/button";

interface PaginationProps {
    page: number;
    totalPages: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
}

const Pagination: React.FC<PaginationProps> = ({ page, totalPages, setPage }) => {
    const handlePrevious = () => {
        if (page > 0) setPage(page - 1);
    };

    const handleNext = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    return (
        <div className="pagination flex justify-between items-center">
            <Button onClick={handlePrevious} disabled={page === 0} variant="secondary">
                &lt; Prev
            </Button>
            <span className='ml-3 mr-3'>
        Page {page + 1} of {totalPages}
      </span>
            <Button onClick={handleNext} disabled={page === totalPages - 1} variant="secondary">
                Next &gt;
            </Button>
        </div>
    );
};

export default Pagination;
