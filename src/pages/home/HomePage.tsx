import { useSelector } from "react-redux"
import AllBlogPostsSection from "./sections/AllBlogPostsSection"
import Hero from "./sections/Hero"
import RecentBlogPostsSection from "./sections/RecentBlogPostsSection"
import { selectAllBlogs, selectRecentBlogs } from "../../redux/blogs/blogSelectors"

/**
 * @component
 * @description The main landing page component for the blog application
 * It is responsible for fetching blog data from the Redux store and rendering 
 * the main structural sections of the homepage: the Hero banner, 
 * the list of recent blog posts, and the complete list of all blog posts with pagination
 * @returns {JSX.Element} The rendered homepage structure
 */
const HomePage = () => {
  // Fetch the complete list of all blog posts from the Redux store
  const blogs = useSelector(selectAllBlogs)

  // Fetch the list of recent blog posts from the Redux store
  const recentBlogs = useSelector(selectRecentBlogs())

  return (
    <div>
      <Hero title="THE BLOG" />
      <RecentBlogPostsSection blogs={recentBlogs} />
      <AllBlogPostsSection blogs={blogs} />
    </div>
  )
}

export default HomePage
