import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";

/**
 * @function selectBlogState
 * @description A basic selector that retrieves the entire 'blogs' slice from the Redux state
 * @param {RootState} state - The full Redux root state
 * @returns {any} The blogs state slice
 */
export const selectBlogState = (state: RootState) => state.blogs

/**
 * @function selectAllBlogs
 * @description Memoized selector to retrieve the complete array of all blog posts
 * @returns {BlogCardPropsInterface[]} The array of all blog posts
 */
export const selectAllBlogs = createSelector(
    // Input selector: depends on the entire 'blogs' state
    [selectBlogState],

    // Output function: returns the state directly (which is the array of blogs)
    blogs => blogs
)

/**
 * @function selectRecentBlogs
 * @description Memoized selector to retrieve the first 4 blog posts, typically used for the "Recent blogs" section
 * The selection is stable unless the 'blogs' state itself changes
 * @returns {BlogCardPropsInterface[]} The array containing the first four blog posts
 */
export const selectRecentBlogs = createSelector(
    // Input selector: depends on the entire 'blogs' state
    [selectBlogState],

    // Output function: returns a slice containing the first 4 elements
    blogs => blogs.slice(0, 4)
)