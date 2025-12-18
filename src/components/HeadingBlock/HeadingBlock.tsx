import type { HeadingBlockInterface } from '../../interfaces';
import TextRender from '../TextRender/TextRender';

/**
 * @component HeadingBlock
 * @description Renders a dynamic heading element (h2, h3, or h4) based on the block level
 * It ensures consistent typography while allowing for flexible heading structures in blog content
 * @param {Object} props - The component props
 * @param {HeadingBlockInterface} props.block - The heading data object containing level and content spans
 * @returns {JSX.Element} A dynamic heading tag with formatted text inside
 */
const HeadingBlock = ({ block }: { block: HeadingBlockInterface }) => {
    // Dynamically determine the tag name based on the level (h2, h3, or h4)
    const H = `h${block.level}` as const

    // Assign font sizes based on the heading level for visual hierarchy
    const fontSize = block.level == 2 ? "text-lg" : "text-base"

    return (
        <H className={`font-bold text-gray-text ${fontSize}`}>
            <TextRender spans={block.content} />
        </H>
    )
}

export default HeadingBlock
