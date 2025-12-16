import { createSlice } from "@reduxjs/toolkit";
import { allBlogPosts } from "../../consts/allBlogPosts";
import type { BlogCardPropsInterface } from "../../interfaces";

/**
 * @constant {BlogCardPropsInterface[]} initialState
 * @description Defines the initial state of the blog slice, populated from a static data source (allBlogPosts)
 */
const initialState: BlogCardPropsInterface[] = allBlogPosts

/**
 * @constant {Slice} blogSlice
 * @description Creates the Redux slice for managing blog post data
 */
const blogSlice = createSlice({
    name: "blogs", // The name used to identify this slice in the store
    initialState, // The array of all blogs
    reducers: {

    }

})

// Export the reducer function to be added to the Redux store
export default blogSlice.reducer