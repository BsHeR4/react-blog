import tagColorMap from "../../consts/tagColors"
import type { TagPropsInterface } from "../../interfaces"

/**
 * @component
 * @description A small, rounded component used to display a content tag or category
 * The background and text color are dynamically determined by the 'color' prop using the 'tagColorMap'
 * @param {TagPropsInterface} props - The component properties
 * @returns {JSX.Element}
 */
const Tag = ({ title, color }: TagPropsInterface) => {
    return (
        <div className={`rounded-full max-w-fit py-0.5 px-2.5 ${tagColorMap[color]}`}>
            <p className="font-medium text-sm">{title}</p>
        </div>
    )
}

export default Tag
