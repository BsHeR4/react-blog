import { configureStore } from "@reduxjs/toolkit";
import blogReducer from "../blogs/blogSlice"

/**
 * @function configureStore
 * @description Creates and configures the Redux store
 * It combines the individual reducers into the root reducer
 */
export const store = configureStore({
    // The root reducer object
    reducer: {
        // Maps the 'blogs' slice name to its corresponding reducer function
        blogs: blogReducer
    }
})

/**
 * @typedef {ReturnType<typeof store.getState>} RootState
 * @description A TypeScript utility type to infer the entire Redux state structure
 */

/**
 * @typedef {typeof store.dispatch} AppDispatch
 * @description A TypeScript utility type to infer the dispatch function type
 */

export type RootState = ReturnType<typeof store.getState>

export default store