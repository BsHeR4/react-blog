import { IoMdArrowRoundForward } from "react-icons/io"
import usePagination, { DOTS } from "../../hooks/usePagination"
import { IoArrowBackOutline } from "react-icons/io5"
import type { PaginationProps } from "../../interfaces"

/**
 * @function Pagination
 * @description A reusable React component for rendering a pagination control bar
 * @param {PaginationProps} props - The props for the Pagination component
 * @returns {JSX.Element | null} The Pagination component UI or null if not needed
 */
const Pagination = ({ totalCount, pageSize, currentPage, onPageChange, siblingCount = 1, className }: PaginationProps) => {

    // Get the array of pages and dots to render from the custom hook
    const paginationRange = usePagination({ totalCount, pageSize, siblingCount, currentPage })

    // Check if pagination is necessary (current page is 0 or less than 2 page buttons are not available)
    if (currentPage === 0 || paginationRange.length < 2) {
        return null // Do not render pagination if only one page exists
    }

    // Calculate the index of the last page by dividing the total count by page size and rounding up
    const lastPage = Math.ceil(totalCount / pageSize)

    return (
        // Main container for the pagination bar
        <ul className={`pagination ${className}`}>

            {/* Previous button */}
            <li
                // Set accessibility attribute
                aria-disabled={currentPage === 1}
                className={`flex items-center text-xl gap-2
                            ${currentPage === 1 ? "cursor-not-allowed" : "cursor-pointer"}`}
                // Handle click to go to the previous page, only if not on the first page
                onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
            >
                <IoArrowBackOutline /> Previous
            </li>

            {/* pages */}
            <div className="flex gap-1">
                {paginationRange.map((page, index) => {

                    // Render DOTS (ellipsis) as a non-clickable item
                    if (page === DOTS) {
                        return (
                            <li
                                key={index}
                                className="flex h-9 min-w-9 items-center justify-center text-zinc-500"
                            >
                                ...
                            </li>
                        )
                    }

                    const pageNumber = page as number
                    const isActive = pageNumber === currentPage

                    // Render individual page number button
                    return (
                        <li
                            key={index}
                            className={`flex h-9 min-w-9 items-center justify-center rounded-md text-sm font-medium transition
                                        ${isActive
                                    ? "bg-light-purple text-purple dark:bg-white dark:text-primary"
                                    : "cursor-pointer border-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                                }`}
                            // Handle click to change to the selected page
                            onClick={() => onPageChange(pageNumber)}
                        >
                            {pageNumber}
                        </li>
                    )
                })}
            </div>

            {/* Next button */}
            <li
                // Set accessibility attribute
                aria-disabled={currentPage === lastPage}
                className={`flex items-center text-xl gap-2
                            ${currentPage === lastPage ? "cursor-not-allowed" : "cursor-pointer"}`}
                // Handle click to go to the next page, only if not on the last page
                onClick={() => currentPage < lastPage && onPageChange(currentPage + 1)}
            >
                Next <IoMdArrowRoundForward />
            </li>
        </ul>
    )
}

export default Pagination
