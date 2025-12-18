import type { ListBlockInterface } from "../../interfaces"
import TextRender from "../TextRender/TextRender"

/**
 * @component ListBlock
 * @description Renders a list of items with support for both ordered (ol) and unordered (ul) styles
 * Each list item is rendered using the TextRender component to support rich text formatting
 * @param {Object} props - The component props
 * @param {ListBlockInterface} props.block - The list data object containing items and list style
 * @returns {JSX.Element} A semantic list element (ul or ol) containing formatted list items
 */
const ListBlock = ({ block }: { block: ListBlockInterface }) => {
    // Determine the list tag based on the 'ordered' property
    const ListTag = block.ordered ? 'ol' : 'ul'

    // Apply list class for each list type
    const listClass = block.ordered
        ? "list-decimal"
        : "list-disc"

    return (
        <ListTag className={`${listClass} pl-6 text-gray-text`}>
            {block.items.map((item, i) => (
                <li key={i}>
                    <TextRender spans={item} />
                </li>
            ))}
        </ListTag>
    )
}

export default ListBlock
