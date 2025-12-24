import React from "react";

const Pagination = ({ totalPages, currentPage, setCurrentPage }) => {
    const getPageNumbers = () => {
        const pages = [];
        
        pages.push(1); // Always include first page

        if (currentPage > 4) {
            pages.push("...");
        }

        // Add dynamic middle pages
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
            if (i > 1 && i < totalPages) {
                pages.push(i);
            }
        }

        if (currentPage < totalPages - 3) {
            pages.push("...");
        }

        if (totalPages > 1) {
            pages.push(totalPages); // Always include last page
        }

        return pages;
    };

    return (
        <ul className="pagination d-flex justify-content-end">
            {/* Previous Button */}
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}>
                    Previous
                </button>
            </li>

            {/* Page Numbers */}
            {getPageNumbers().map((page, index) => (
                <li key={index} className={`page-item ${currentPage === page ? "active" : ""} ${page === "..." ? "disabled" : ""}`}>
                    {page === "..." ? (
                        <span className="page-link">...</span>
                    ) : (
                        <button className="page-link" onClick={() => setCurrentPage(page)}>
                            {page}
                        </button>
                    )}
                </li>
            ))}

            {/* Next Button */}
            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages}>
                    Next
                </button>
            </li>
        </ul>
    );
};

export default Pagination;
