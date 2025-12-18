import type { TextRenderPropsInterface } from "../../interfaces"


/**
 * @component TextRender
 * @description Renders an array of text nodes with support for bold styling and hyperlinks
 * It handles overlapping styles (e.g., a bold link) correctly
 * @param {TextRenderPropsInterface} props - The component props containing the spans array
 * @returns {JSX.Element} A fragment containing the formatted text nodes
 */
const TextRender = ({ spans }: TextRenderPropsInterface) => {
    return (
        <>
            {spans.map((span, index) => {
                const content = span.bold ? (
                    <strong className="font-bold">{span.text}</strong>
                ) : (
                    span.text
                )

                if (span.link) {
                    return (
                        <a
                            key={`${span.text}-${index}`}
                            href={span.link}
                            target="_blank"
                            className="link"
                        >
                            {content}
                        </a>
                    )
                }

                return <span key={`${span.text}-${index}`}>{content}</span>
            })}
        </>
    )
}

export default TextRender