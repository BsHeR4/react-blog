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
            <div className="flex flex-col desktop:grid grid-cols-2 gap-8">
                <BlogCard
                    className={"row-span-2"}
                    id={blogs[0].id}
                    img={blogs[0].img}
                    author={blogs[0].author}
                    publishDate={blogs[0].publishDate}
                    title={blogs[0].title}
                    description={blogs[0].description}
                    tags={blogs[0].tags}
                />
                <div className="flex flex-col gap-8">
                    <BlogCard
                        className={"h-full"}
                        id={blogs[1].id}
                        img={blogs[1].img}
                        author={blogs[1].author}
                        publishDate={blogs[1].publishDate}
                        title={blogs[1].title}
                        description={blogs[1].description}
                        tags={blogs[1].tags}
                        cardMode="horizontal"
                        lineClamping
                    />
                    <BlogCard
                        className={"h-full"}
                        id={blogs[2].id}
                        img={blogs[2].img}
                        author={blogs[2].author}
                        publishDate={blogs[2].publishDate}
                        title={blogs[2].title}
                        description={blogs[2].description}
                        tags={blogs[2].tags}
                        cardMode="horizontal"
                        lineClamping
                    />
                </div>
                <BlogCard
                    className={"h-full col-span-2 "}
                    id={blogs[3].id}
                    img={blogs[3].img}
                    author={blogs[3].author}
                    publishDate={blogs[3].publishDate}
                    title={blogs[3].title}
                    description={blogs[3].description}
                    tags={blogs[3].tags}
                    cardMode="horizontal-vertical"
                    imageClassName="w-1/2"
                />
            </div>
        </Section>

    )
}

export default RecentBlogPostsSection
