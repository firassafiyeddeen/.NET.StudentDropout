import React from 'react';
import './Pagination.scss';

const Pagination = ({page, totalPages, setPage}) => {
    const handlePrevious = () => {
        if (page > 0) setPage(page - 1);
    };

    const handleNext = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    return (
        <div className="pagination">
            <button onClick={handlePrevious} disabled={page === 0}>&lt; Prev</button>
            <span>Page {page + 1} of {totalPages}</span>
            <button onClick={handleNext} disabled={page === totalPages - 1}>Next &gt;</button>
        </div>
    );
};

export default Pagination;
