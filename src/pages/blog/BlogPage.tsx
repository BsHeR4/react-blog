import { useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { selectBlogById, selectRecentBlogs } from "../../redux/blogs/blogSelectors"
import RecentBlogPosts from "../../shared-sections/RecentBlogPosts"
import BlogDetails from "./sections/BlogDetails"
import Newslatters from "../../shared-sections/Newslatters"

const BlogPage = () => {
    const params = useParams()
    const blog = useSelector(selectBlogById(params.id))
    const recentBlogs = useSelector(selectRecentBlogs(9))
    return (
        <div className="grid tablet:grid-cols-3 gap-x-8 white-spacing">
            <div className="order-2 tablet:order-1">
                <RecentBlogPosts blogs={recentBlogs} />
            </div>
            <div className="order-1 tablet:order-2 tablet:col-span-2">
                <BlogDetails blog={blog} />
            </div>
            <div className="pt-8 tablet:col-start-2 tablet:col-span-2 order-3">
                <Newslatters
                    subheader="Newslatters"
                    header="Stories and interviews"
                    description="Subscribe to learn about new product features, the latest in technology, solutions, and updates."
                />
            </div>
        </div>
    )
}

export default BlogPage
