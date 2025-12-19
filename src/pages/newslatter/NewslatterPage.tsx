import { useSelector } from "react-redux"
import Newslatters from "../../shared-sections/Newslatters"
import { selectRecentBlogs } from "../../redux/blogs/blogSelectors"
import RecentBlogPosts from "../../shared-sections/RecentBlogPosts"

const NewslatterPage = () => {

  // Fetch the list of recent blog posts from the Redux store
  const recentBlogs = useSelector(selectRecentBlogs(3))

  return (
    <div className="white-spacing">
      <Newslatters
        header="Stories and interviews"
        subheader="Newslatters"
        description="Subscribe to learn about new product features, the latest in technology, solutions, and updates."
        key={"newslatter_for_newslatter_page"}
      />

      <RecentBlogPosts
        blogs={recentBlogs}
        sideMode={false}
      />
    </div>
  )
}

export default NewslatterPage
