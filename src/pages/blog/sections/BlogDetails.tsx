import BlogContentRender from "../../../components/BlogContentRender/BlogContentRender"
import Tag from "../../../components/Tag/Tag"
import type { BlogInterface } from "../../../interfaces"

/**
 * @component BlogDetails
 * @description The layout component for the single blog post page
 * It displays the main post metadata (date, title, cover image), 
 * delegates body rendering to BlogContentRender, and lists associated tags
 * * @param {BlogInterface} props - The component props containing the blog data object
 * @returns {JSX.Element} The full layout for a blog post details view
 */
const BlogDetails = ({ blog }: BlogInterface) => {
    return (
        <article>
            {/* Post Header: Date and Title */}
            <header>
                <span className="text-purple font-semibold text-sm">
                    {blog?.publishDate}
                </span>
                <h1 className="text-secondary font-bold text-4xl pt-8">
                    {blog?.title}
                </h1>
            </header>

            {/* Featured Image */}
            <div className="py-8">
                <img 
                    className="w-full"
                    src={blog?.img} 
                    alt={blog?.title || "Blog cover image"} 
                />
            </div>

            {/* Dynamic Blog Body Content */}
            <section>
                <BlogContentRender blocks={blog?.content} />
            </section>

            {/* Post Footer: Categories/Tags */}
            <footer className="flex flex-wrap gap-2 pt-6 pb-12 border-b border-gray-200 mb-12">
                {blog?.tags.map((tag, index) => (
                    <Tag key={`${tag.title}-${index}`} title={tag.title} color={tag.color} />
                ))}
            </footer>
        </article>
    )
}

export default BlogDetails