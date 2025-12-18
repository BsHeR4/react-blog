import type { ParagraphBlockInterface } from '../../interfaces'
import TextRender from '../TextRender/TextRender'

/**
 * @component ParagraphBlock
 * @description Renders a standard blog paragraph using the ParagraphBlock interface.
 * It utilizes the TextRender component to handle formatted text segments (spans)
 * @param {Object} props - The component props
 * @param {ParagraphBlockInterface} props.block - The paragraph data object containing content spans
 * @returns {JSX.Element} A styled paragraph element containing formatted text
 */
const ParagraphBlock = ({ block }: { block: ParagraphBlockInterface }) => {
    return (
        <p className="text-gray-text leading-6">
            <TextRender spans={block.content} />
        </p>
    )
}

export default ParagraphBlock
