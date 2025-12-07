import Hero from "./sections/Hero"
import RecentBlogPostsSection from "./sections/RecentBlogPostsSection"

/**
 * @component
 * @description The main landing page component for the blog application
 * It combines the main Hero banner and the Recent Blog Posts list
 * @returns {JSX.Element}
 */
const HomePage = () => {
  return (
    <div>
      <Hero title="THE BLOG" />
      <RecentBlogPostsSection />
    </div>
  )
}

export default HomePage
