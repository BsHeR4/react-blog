import { useMemo, useState } from "react"
import BlogCard from "../../../components/BlogCard/BlogCard"
import Section from "../../../components/Section/Section"
import Pagination from "../../../components/Pagination/Pagination"
import type { AllBlogPostsSectionProps } from "../../../interfaces"

/**
 * @constant {number} PAGE_SIZE
 * @description Defines the maximum number of blog posts to display per page
 */
const PAGE_SIZE = 6

/**
 * @function AllBlogPostsSection
 * @description A section component responsible for displaying all blog posts with pagination functionality
 * @param {AllBlogPostsSectionProps} props - The component props, including the array of all blogs
 * @returns {JSX.Element} The rendered section containing blog cards and pagination controls
 */
const AllBlogPostsSection = ({ blogs }: AllBlogPostsSectionProps) => {
  // State hook to manage the currently active page number, Starts at page 1
  const [currentPage, setCurrentPage] = useState(1)

  /**
   * @constant {BlogCardPropsInterface[]} currentBlogs
   * @description Memoized calculation to determine the subset of blog posts to display for the current page
   * Dependencies: `blogs` (to react to data changes) and `currentPage` (to slice the correct range)
   */
  const currentBlogs = useMemo(() => {
    // Calculate the starting index for slicing the `blogs` array
    const startIndex = (currentPage - 1) * PAGE_SIZE

    // Calculate the ending index (exclusive) for slicing the `blogs` array
    const endIndex = startIndex + PAGE_SIZE

    // Return the slice of the array corresponding to the current page
    return blogs.slice(startIndex, endIndex)
  }, [blogs, currentPage])

  return (
    // Main Section component with a descriptive title
    <Section title="All blog posts">

      {/* Blog Cards container */}
      <div className="all-blogs">

        {/* Map over the currently visible blog posts and render a BlogCard for each */}
        {currentBlogs.map((blog, index) => (
          <BlogCard
            id={blog.id}
            key={index}
            img={blog.img}
            author={blog.author}
            publishDate={blog.publishDate}
            title={blog.title}
            description={blog.description}
            tags={blog.tags}
            imageClassName="tablet:min-h-[240px] desktop:min-h-[255px]"
            lineClamping
          />
        ))}
      </div>

      {/* Pagination Controls container */}
      <div className="mt-12 flex justify-center">
        <Pagination
          totalCount={blogs.length}
          pageSize={PAGE_SIZE}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </Section>
  )
}

export default AllBlogPostsSection
