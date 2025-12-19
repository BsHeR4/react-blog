import { LuArrowUpRight } from "react-icons/lu";
import Tag from "../Tag/Tag";
import type { BlogCardPropsInterface } from "../../interfaces";
import { Link } from "react-router-dom";

/**
 * @component
 * @description A versatile component for displaying a summary of a blog post
 * It supports two main display modes: 'vertical' (image on top, content below)
 * and 'horizontal' (image next to content)
 * @param {BlogCardPropsInterface} props - The properties of the card imported from the interface
 * @returns {JSX.Element}
 */
const BlogCard = ({ id, img, author, publishDate, title, description, tags, cardMode = 'vertical', lineClamping = false, className, imageClassName }: BlogCardPropsInterface) => {

    return (
        <Link to={`/blogs/${id}`} className={`${className}`}>
            <div className={`flex ${`${cardMode}-blog-card`}`}>
                <img className={`h-full max-h-[255px] ${imageClassName}`} src={img} alt={`${img}_image`} />
                <div>
                    <span className="text-purple font-semibold text-sm">{author} • {publishDate}</span>
                    <div className="flex items-center justify-between">
                        <h2 className="py-3 text-2xl font-semibold">{title}</h2>
                        <LuArrowUpRight className="text-2xl" />
                    </div>
                    <p className={`text-base text-gray-text max-w-full ${lineClamping && 'line-clamp-2'}`}>{description}</p>
                    <div className="flex flex-wrap gap-2 pt-6">
                        {
                            tags.map((tag, index) => {
                                return <Tag key={index} title={tag.title} color={tag.color} />
                            })
                        }
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default BlogCard
