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
 * @param {number} maxRange - The number of blog posts to return (default: 4)
 * @returns {BlogCardPropsInterface[]} The array containing the first four blog posts
 */
export const selectRecentBlogs = (maxRange: number = 4) => createSelector(
    // Input selector: depends on the entire 'blogs' state
    [selectBlogState],

    // Output function: returns a slice containing the first 4 elements
    blogs => blogs.slice(0, maxRange)
)

/**
 * @function selectBlogById
 * @description A memoized selector that retrieves a specific blog post from the store by its ID
 * It uses the `createSelector` utility to ensure optimal performance through memoization
 * @param {string | undefined} id - The unique identifier of the blog post to find
 * @returns {BlogCardPropsInterface | undefined} The matching blog object or undefined if no match is found
 */
export const selectBlogById = (id: string | undefined) => createSelector(
    [selectBlogState],

    blogs => blogs.find((blog) => blog.id == id)
)