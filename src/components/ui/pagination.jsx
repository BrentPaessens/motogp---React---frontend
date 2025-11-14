import React from "react";
import styles from "./pagination.module.css";

function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null; // Hide pagination if only one page

    const getPageNumbers = () => {
        let start = Math.max(1, currentPage - 3);
        let end = Math.min(totalPages, currentPage + 3);
        let pages = [];

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        return pages;
    };

    return (
        <nav className={styles.pagination}>
            <ul>
                {/* Previous Button */}
                <li className={currentPage === 1 ? styles.disabled : ""}>
                    <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
                        ‹
                    </button>
                </li>

                {/* Page Numbers */}
                {currentPage > 4 && (
                    <>
                        <li>
                            <button onClick={() => onPageChange(1)}>1</button>
                        </li>
                        {currentPage > 5 && <li className={styles.dots}>...</li>}
                    </>
                )}

                {getPageNumbers().map((page) => (
                    <li key={page} className={page === currentPage ? styles.active : ""}>
                        <button onClick={() => onPageChange(page)}>{page}</button>
                    </li>
                ))}

                {currentPage < totalPages - 3 && (
                    <>
                        {currentPage < totalPages - 4 && <li className={styles.dots}>...</li>}
                        <li>
                            <button onClick={() => onPageChange(totalPages)}>{totalPages}</button>
                        </li>
                    </>
                )}

                {/* Next Button */}
                <li className={currentPage === totalPages ? styles.disabled : ""}>
                    <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                        ›
                    </button>
                </li>
            </ul>
        </nav>
    );
}

export default Pagination;
