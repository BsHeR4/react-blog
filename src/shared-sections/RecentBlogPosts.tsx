import BlogCard from "../components/BlogCard/BlogCard"
import type { BlogCardPropsInterface } from "../interfaces"

const RecentBlogPosts = ({ blogs }: { blogs: Array<BlogCardPropsInterface> }) => {
    return (
        <>
            <h2 className="text-2xl font-semibold text-secondary pb-8">
                Recent blog posts
            </h2>
            <div className="flex flex-col gap-8">
                {
                    blogs.map((blog, index) => {
                        return <BlogCard
                            key={index}
                            id={blog.id}
                            img={blog.img}
                            author={blog.author}
                            publishDate={blog.publishDate}
                            title={blog.title}
                            description={blog.description}
                            tags={blog.tags}
                        />
                    })
                }
            </div>
        </>
    )
}

export default RecentBlogPosts
