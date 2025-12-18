import type { ImageBlockInterface } from "../../interfaces"

/**
 * @component ImageBlock
 * @description A semantic component that renders an image within a figure tag
 * It includes support for alt text and an optional caption styled for blog content
 * @param {Object} props - The component props
 * @param {ImageBlockInterface} props.block - The image data object containing src, alt, and optional caption
 * @returns {JSX.Element} A semantic figure element containing the image and its caption
 */
const ImageBlock = ({ block }: { block: ImageBlockInterface }) => {
    return (
        <figure>
            <img src={block.src} alt={block.alt} className='w-full' />
            {block.caption && (
                <figcaption className="text-gray-text mt-3 text-center desktop:px-28">
                    {block.caption}
                </figcaption>
            )}
        </figure>
    )
}

export default ImageBlock
