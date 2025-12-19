import type { Block } from "../types/blockContent"
import type { CardMode } from "../types/cardMode"
import type { TagColor } from "../types/tag"

/**
 * @interface navPropsInterface
 * @description Interface defining properties for the Nav and Drawer components
 * @property {string} title - The application or navigation bar title
 * @property {Array<navItemInterface>} navItems - An array of navigation link objects
 */
export interface navPropsInterface {
    title: string
    navItems: Array<navItemInterface>
}

/**
 * @interface navItemInterface
 * @description Interface defining the structure of a single navigation item
 * @property {string} title - The display text for the navigation link
 * @property {string} link - The route path for the link
 */
export interface navItemInterface {
    title: string
    link: string
}

/**
 * @interface navItemsPropsInterface
 * @description Interface defining properties for the NavItems component
 * @property {Array<navItemInterface>} navItems - An array containing all navigation link definitions
 */
export interface navItemsPropsInterface {
    navItems: Array<navItemInterface>
}

/**
 * @interface ThemeInterface
 * @description Interface defining the shape of the Theme Context data
 * @property {boolean} darkModeOn - Indicates whether dark mode is currently active
 * @property {React.Dispatch<React.SetStateAction<boolean>>} setDarkModeOn - Function to toggle the dark mode state
 */
export interface ThemeInterface {
    darkModeOn: boolean,
    setDarkModeOn: React.Dispatch<React.SetStateAction<boolean>>
}

/**
 * @interface HeroPropsInterface
 * @description Defines the properties required for the Hero component
 * @property {string} title - The main title to be displayed in the hero section
 */
export interface HeroPropsInterface {
    title: string
}

/**
 * @interface TagPropsInterface
 * @description Defines the required properties for the Tag component
 * @property {string} title - The visible text displayed inside the tag (e.g., "Design")
 * @property {TagColor} color - The predefined color key used to style the tag
 */
export interface TagPropsInterface {
    title: string
    color: TagColor
}

/**
 * @interface BlogCardPropsInterface
 * @description Comprehensive definition of all properties for a blog post and its card representation
 * @property {string} id - The unique identifier for the blog post
 * @property {string} title - The main headline of the blog post
 * @property {string} author - The name of the person who wrote the post
 * @property {string} description - A short excerpt or summary for the card view
 * @property {string} publishDate - The date the post was made public
 * @property {string} img - The URL or path to the featured cover image
 * @property {Array<TagPropsInterface>} tags - A list of categories or tags assigned to the post
 * @property {Block[]} [content] - Optional. An array of content blocks forming the body of the post
 * @property {CardMode} [cardMode] - Optional. Defines visual layout: 'vertical', 'horizontal' or 'horizontal-vertical'
 * @property {boolean} [lineClamping] - Optional. If true, limits the description text to a specific number of lines
 * @property {string} [className] - Optional. Additional CSS classes for custom styling
 * @property {string} [imageClassName] - Optional. Additional CSS classes for custom image styling
 */
export interface BlogCardPropsInterface {

    id: string
    title: string
    author: string
    description: string
    publishDate: string
    img: string
    tags: Array<TagPropsInterface>
    content?: Block[]
    cardMode?: CardMode
    lineClamping?: boolean
    className?: string
    imageClassName?: string
}

/**
 * @interface SectionProps
 * @description Defines the properties for the Section component
 * @property {string} title - The title of the section displayed as h2
 * @property {React.ReactNode} children - The content elements inside the section
 */
export interface SectionPropsInterface {
    title: string
    children: React.ReactNode
}

/**
 * @interface UsePaginationParamsInterface
 * @description Defines the parameters required for the `usePagination` hook
 * 
 * @property {number} totalCount - The total number of items to paginate
 * @property {number} pageSize - The maximum number of items per page
 * @property {number} [siblingCount=1] - The number of page numbers to show on either side of the current page. Defaults to 1
 * @property {number} currentPage - The currently active page number
 */
export interface UsePaginationParamsInterface {
    totalCount: number
    pageSize: number
    siblingCount?: number
    currentPage: number
}


/**
 * @interface PaginationProps
 * @description Defines the props for the Pagination component
 * 
 * @property {number} totalCount - The total number of items to paginate
 * @property {number} pageSize - The maximum number of items per page
 * @property {number} currentPage - The currently active page number
 * @property {(page: number) => void} onPageChange - Callback function to be executed when the page changes, Receives the new page number
 * @property {number} [siblingCount=1] - The number of page numbers to show on either side of the current page. Defaults to 1
 * @property {string} [className=""] - Optional CSS class name for styling the component container
 */
export interface PaginationProps {
    totalCount: number
    pageSize: number
    currentPage: number
    onPageChange: (page: number) => void
    siblingCount?: number
    className?: string
}

/**
 * @interface AllBlogPostsSectionProps
 * @description Defines the props for the AllBlogPostsSection component
 * 
 * @property {BlogCardPropsInterface[]} blogs - An array containing all blog post data
 */
export interface AllBlogPostsSectionProps {
    blogs: BlogCardPropsInterface[]
}

/**
 * @interface BlogInterface
 * @description Used for components that require a single blog object, such as a details page
 * @property {BlogCardPropsInterface | undefined} blog - The blog post data or undefined if not found
 */
export interface BlogInterface {
    blog: BlogCardPropsInterface | undefined
}

/**
 * @interface InputInterface
 * @description Defines the properties required for the Input component
 * @property {string} name - The unique identifier for the input field, used in form data
 * @property {string} type - The type of input element (e.g., 'text', 'email', 'password', 'number')
 * @property {boolean} [required=true] - Optional. Specifies if the input is mandatory for form submission
 * @property {string} placeholder - The hint text displayed inside the field before the user enters a value
 * @property {string} [className] - Optional. Custom CSS classes for styling overrides and layout adjustments
 */
export interface InputInterface {
    name: string
    type: string
    required?: boolean
    placeholder: string
    className?: string
}

/**
 * @interface NewslettersInterface
 * @description Defines the structure for the newsletter subscription section
 * @property {string} header - The main title of the newsletter section
 * @property {string} subheader - A secondary title or category label
 * @property {string} description - A brief text explaining the benefits of subscribing
 */
export interface NewlattersInterface {
    header: string
    subheader: string
    description: string
}

/**
 * @interface ButtonPropsInterface
 * @description Defines the properties for the Button component
 * @property {string} title - The text label to be displayed inside the button
 * @property {string} [className] - Optional custom CSS classes for additional styling or layout overrides
 */
export interface ButtonPropsInterface {
    title: string
    className?: string
}

export interface RecentBlogPostsInterface {
    blogs: Array<BlogCardPropsInterface>
    sideMode?: boolean
}

// ---------------------------------------------------
// Format Blog Content Interfaces
// ---------------------------------------------------

/**
 * @interface TextNodeInterface
 * @description Represents a segment of text with formatting options
 */
export interface TextNodeInterface {
    text: string
    bold?: boolean
    link?: string
}

/**
 * @interface BaseBlockInterface
 * @description Internal base interface for all content blocks
 */
interface BaseBlockInterface {
    type: string
}

/**
 * @interface ParagraphBlockInterface
 * @description A block representing a text paragraph
 */
export interface ParagraphBlockInterface extends BaseBlockInterface {
    type: "paragraph"
    content: TextNodeInterface[]
}

/**
 * @interface HeadingBlockInterface
 * @description A block representing a section heading
 */
export interface HeadingBlockInterface extends BaseBlockInterface {
    type: "heading"
    level: 2 | 3 | 4
    content: TextNodeInterface[]
}

/**
 * @interface ImageBlockInterface
 * @description A block representing an image with metadata
 */
export interface ImageBlockInterface extends BaseBlockInterface {
    type: "image"
    src: string
    alt?: string
    caption?: string
}

/**
 * @interface ListBlockInterface
 * @description A block representing an ordered or unordered list
 */
export interface ListBlockInterface extends BaseBlockInterface {
    type: "list"
    ordered?: boolean
    items: TextNodeInterface[][]
}

/**
 * @interface TextSpanInterface
 * @description A simple text span with basic formatting
 */
export interface TextSpanInterface {
    text: string
    bold?: boolean
    underline?: boolean
}

/**
 * @interface TextRenderPropsInterface
 * @description Props for the TextRender component
 */
export interface TextRenderPropsInterface {
    spans: TextNodeInterface[];
}