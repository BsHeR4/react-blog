import BlogCard from "../../../components/BlogCard/BlogCard"
import Section from "../../../components/Section/Section"

/**
 * @component
 * @description This section displays a curated list of recent blog posts using a 2-column grid layout
 * It features a prominent large vertical card and a mix of horizontal cards below it
 * @returns {JSX.Element}
 */
const RecentBlogPostsSection = () => {
    return (
        <Section
            title="Recent blog posts"
        >
            <div className="grid grid-cols-2 auto-rows-min gap-8">
                <BlogCard
                    className="row-span-2"
                    img={"/assets/imgs/RecentBlogPosts/UxReview.png"}
                    author={"Olivia Rhye"}
                    publishDate={"1 Jan 2023"}
                    title={"UX review presentations"}
                    description={"How do you create compelling presentations that wow your colleagues and impress your managers?"}
                    tags={[
                        { title: "Design", color: "purple" },
                        { title: "Research", color: "blue" },
                        { title: "Presentation", color: "pink" },
                    ]}
                    link=""
                />
                <BlogCard
                    img={"/assets/imgs/RecentBlogPosts/Migrating.png"}
                    author={"Phoenix Baker"}
                    publishDate={"1 Jan 2023"}
                    title={"Migrating to Linear 101"}
                    description={"Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get"}
                    tags={[
                        { title: "Design", color: "indigo" },
                        { title: "Research", color: "pink" },
                    ]}
                    link=""
                    cardMode="horizontal"
                />
                <BlogCard
                    img={"/assets/imgs/RecentBlogPosts/Building.png"}
                    author={"Lana Steiner"}
                    publishDate={"1 Jan 2023"}
                    title={"Building your API Stack"}
                    description={"The rise of RESTful APIs has been met by a rise in tools for creating, testing, and manag"}
                    tags={[
                        { title: "Design", color: "green" },
                        { title: "Research", color: "pink" },
                    ]}
                    link=""
                    cardMode="horizontal"
                />
                <BlogCard
                    className="col-span-2"
                    img={"/assets/imgs/RecentBlogPosts/GridSystem.png"}
                    author={"Olivia Rhye"}
                    publishDate={"1 Jan 2023"}
                    title={"Grid system for better Design User Interface"}
                    description={"A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate."}
                    tags={[
                        { title: "Design", color: "purple" },
                        { title: "Interface", color: "pink" },
                    ]}
                    link=""
                    cardMode="horizontal"
                />
            </div>
        </Section>

    )
}

export default RecentBlogPostsSection
