import type { Block } from "../../types/blockContent"
import HeadingBlock from "../HeadingBlock/HeadingBlock"
import ImageBlock from "../ImageBlock/ImageBlock"
import ListBlock from "../ListBlock/ListBlock"
import ParagraphBlock from "../ParagraphBlock/ParagraphBlock"

/**
 * @component BlogContentRender
 * @description The main entry point for rendering structured blog content
 * It iterates through an array of content blocks and dynamically renders
 * the appropriate component based on the block type
 * @param {Object} props - The component props
 * @param {Block[] | undefined} props.blocks - An array of block objects (Heading, Image, List, or Paragraph)
 * @returns {JSX.Element} A wrapper div containing the sequence of rendered content blocks
 */
const BlogContentRender = ({ blocks }: { blocks: Block[] | undefined }) => {
    return (
        <div className="space-y-3">
            {blocks?.map((block, index) => {
                switch (block.type) {
                    case "paragraph":
                        return <ParagraphBlock key={index} block={block} />
                    case "heading":
                        return <HeadingBlock key={index} block={block} />
                    case "image":
                        return <ImageBlock key={index} block={block} />
                    case "list":
                        return <ListBlock key={index} block={block} />
                    default:
                        return null
                }
            })}
        </div>
    )
}

export default BlogContentRender
