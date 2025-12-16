import { useMemo } from "react"
import type { UsePaginationParamsInterface } from "../interfaces"

/**
 * @constant {string} DOTS
 * @description Represents the ellipsis (...) used to denote skipped page numbers
 */
export const DOTS = "..."

/**
 * @function usePagination
 * @description A custom hook that calculates the range of pages and dots to display in a pagination bar
 * @param {UsePaginationParamsInterface} params - The parameters for pagination calculation
 * @returns {(number | string)[]} An array of page numbers (number) and the DOTS symbol (string) to be rendered
 */
const usePagination = ({ totalCount, pageSize, siblingCount = 1, currentPage }: UsePaginationParamsInterface): (number | string)[] => {


    /**
     * @function range
     * @description Helper function to create an array of numbers within a specified range (inclusive)
     * @param {number} start - The starting number of the range
     * @param {number} end - The ending number of the range
     * @returns {number[]} An array containing numbers from start to end
     */
    const range = (start: number, end: number): number[] => {
        return Array.from({ length: end - start + 1 }, (_, i) => i + start)
    }

    /**
     * @constant {Array<number | string>} paginationRange
     * @description Memoized result of the pagination range calculation.
     */
    const paginationRange = useMemo(() => {
        // Calculate the total number of pages
        const totalPageCount = Math.ceil(totalCount / pageSize)

        // Calculate the minimum number of slots needed (First, Last, Current, 2*Siblings, and 2 slots for boundary numbers)
        const totalPageNumbers = siblingCount * 2 + 5

        /**
         * Case 1: All pages fit without dots
         * If the total number of pages is less than or equal to the totalPageNumbers we want to display,
         * return the entire range of pages
         */
        if (totalPageNumbers >= totalPageCount) {
            return range(1, totalPageCount)
        }

        // Calculate the indices for the left and right siblings around the current page
        const leftSiblingIndex = Math.max(currentPage - siblingCount, 1)
        const rightSiblingIndex = Math.min(
            currentPage + siblingCount,
            totalPageCount
        )

        // Determine if dots should be shown on the left (if leftSiblingIndex is greater than the second page)
        const shouldShowLeftDots = leftSiblingIndex > 2

        // Determine if dots should be shown on the right (if rightSiblingIndex is less than the third-to-last page)
        const shouldShowRightDots = rightSiblingIndex < totalPageCount - 2

        const firstPageIndex = 1
        const lastPageIndex = totalPageCount

        /*
         * Case 2: No left dots shown, but right dots should be shown
         * This means the current page is close to the start
         */
        if (!shouldShowLeftDots && shouldShowRightDots) {
            // Calculate the number of items needed for the left section (including current, siblings, first page, and two pages before dots)
            // e.g., 1, 2, 3, 4, 5... (3 pages + 2 * siblings)
            const leftItemCount = 3 + 2 * siblingCount

            // Return the range from 1, followed by DOTS, and the last page
            return [...range(1, leftItemCount), DOTS, lastPageIndex]
        }

        /*
         * Case 3: Left dots shown, but no right dots should be shown
         * This means the current page is close to the end
         */
        if (shouldShowLeftDots && !shouldShowRightDots) {
            // Calculate the number of items needed for the right section
            const rightItemCount = 3 + 2 * siblingCount

            // Calculate the start page for the right-side range
            const startPage = totalPageCount - rightItemCount + 1

            // Return the first page, DOTS, and the range leading up to the last page
            return [
                firstPageIndex,
                DOTS,
                ...range(startPage, totalPageCount),
            ]
        }

        /*
         * Case 4: Both left and right dots should be shown
         * This means the current page is somewhere in the middle
         */
        return [
            firstPageIndex,
            DOTS,
            ...range(leftSiblingIndex, rightSiblingIndex), // The range around the current page
            DOTS,
            lastPageIndex,
        ]
    }, [totalCount, pageSize, siblingCount, currentPage]) // Dependencies for useMemo hook

    return paginationRange
}

export default usePagination