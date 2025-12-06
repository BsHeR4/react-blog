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
    title: string;
}