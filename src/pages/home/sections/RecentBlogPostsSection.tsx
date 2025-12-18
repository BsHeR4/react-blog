import BlogCard from "../../../components/BlogCard/BlogCard"
import Section from "../../../components/Section/Section"
import type { BlogCardPropsInterface } from "../../../interfaces"

/**
 * @component
 * @description This section displays a curated list of recent blog posts using a 2-column grid layout
 * It features a prominent large vertical card and a mix of horizontal cards below it
 * @returns {JSX.Element}
 */
const RecentBlogPostsSection = ({ blogs }: { blogs: Array<BlogCardPropsInterface> }) => {

    const classBlogCard = (index: number) => {
        if (index == 0)
            return "row-span-2"
        if (index == 3)
            return "col-span-2"

        return
    }

    return (
        <Section
            title="Recent blog posts"
        >
            <div className="flex flex-col desktop:grid grid-cols-2 auto-rows-min gap-8">
                {
                    blogs.map((blog: BlogCardPropsInterface, index: number) => {
                        return <BlogCard
                            className={classBlogCard(index)}
                            key={index}
                            id={blog.id}
                            img={blog.img}
                            author={blog.author}
                            publishDate={blog.publishDate}
                            title={blog.title}
                            description={blog.description}
                            tags={blog.tags}
                            cardMode={index == 0 ? "vertical" : index == blogs.length - 1 ? "horizontal-vertical" : "horizontal"}
                        />
                    })
                }
            </div>
        </Section>

    )
}

export default RecentBlogPostsSection
