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
 * @description Defines all properties required for the BlogCard component
 * @property {string} img - The URL or path to the blog post's main image
 * @property {string} author - The name of the blog post's author
 * @property {string} publishDate - The date the post was published (formatted string)
 * @property {string} title - The main title of the blog post
 * @property {string} description - A short summary or excerpt of the blog post content
 * @property {Array<TagPropsInterface>} tags - A list of tags associated with the post
 * @property {string} link - The target URL for the full blog post
 * @property {CardMode} [cardMode] - Optional, Defines the layout: 'vertical' (default) or 'horizontal'
 * @property {boolean} lineClamping - Indicates whether clamping is active or not
 * @property {string} [className] - Optional, Custom CSS classes for styling overrides
 */
export interface BlogCardPropsInterface {

    img: string
    author: string
    publishDate: string
    title: string
    description: string
    tags: Array<TagPropsInterface>
    link: string
    cardMode?: CardMode
    lineClamping?: boolean
    className?: string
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