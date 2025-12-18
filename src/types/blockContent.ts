import type { HeadingBlockInterface, ImageBlockInterface, ListBlockInterface, ParagraphBlockInterface } from "../interfaces";

/**
 * @type Block
 * @description Union type for all possible content blocks in a blog post
 */
export type Block =
    | HeadingBlockInterface
    | ParagraphBlockInterface
    | ImageBlockInterface
    | ListBlockInterface