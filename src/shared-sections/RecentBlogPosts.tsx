import BlogCard from "../components/BlogCard/BlogCard";
import type { RecentBlogPostsInterface } from "../interfaces";

const RecentBlogPosts = ({ blogs, sideMode = true }: RecentBlogPostsInterface) => {
    const sideModeClass = sideMode
        ? "flex-col"
        : "grid desktop:grid-cols-3 tablet:grid-cols-2"

    return (
        <>
            <h2 className="text-2xl font-semibold text-secondary pb-8">
                Recent blog posts
            </h2>
            <div className={`grid ${sideModeClass} gap-8`}>
                {blogs.map((blog, index) => {
                    const isLast = index === blogs.length - 1;
                    const lastItemClass = (!sideMode && isLast)
                        ? "tablet:col-span-2 desktop:col-span-1"
                        : "";

                    return (
                        <BlogCard
                            key={index}
                            id={blog.id}
                            img={blog.img}
                            author={blog.author}
                            publishDate={blog.publishDate}
                            title={blog.title}
                            description={blog.description}
                            tags={blog.tags}
                            className={`${lastItemClass}`}
                        />
                    )
                })}
            </div>
        </>
    )
}

export default RecentBlogPosts