import { configureStore } from "@reduxjs/toolkit";
import blogReducer from "./../slice/blogSlice"

const store = configureStore({
    reducer: {
        blogs: blogReducer
    }
})

export default store