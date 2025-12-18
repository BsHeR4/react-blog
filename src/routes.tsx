import { createBrowserRouter } from "react-router-dom"
import App from "./App"
import HomePage from "./pages/home/HomePage"
import DetailBlogPage from "./pages/blog/BlogPage"

const routes = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: <HomePage />
            },
            {
                path: 'blogs/:id',
                element: <DetailBlogPage />
            }
        ]
    }
])

export default routes