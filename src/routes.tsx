import { createBrowserRouter } from "react-router-dom"
import App from "./App"
import HomePage from "./pages/home/HomePage"
import BlogPage from "./pages/blog/BlogPage"
import NewslatterPage from "./pages/newslatter/NewslatterPage"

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
                element: <BlogPage />
            },
            {
                path: 'newslatter',
                element: <NewslatterPage />
            }
        ]
    }
])

export default routes