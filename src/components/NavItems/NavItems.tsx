import { NavLink } from "react-router-dom"
import type { navItemsPropsInterface } from "../../interfaces"

/**
 * @component
 * @description Component responsible for rendering a list of navigation items as links
 * It uses NavLink from react-router-dom to automatically apply styling to the active link
 * @param {navItemsPropsInterface} props - Component properties containing the array of navigation items
 * @returns {JSX.Element}
 */
const NavItems = ({ navItems }: navItemsPropsInterface) => {
    return (
        <ul className="flex flex-col tablet:flex-row gap-5 tablet:gap-3.5 text-lg desktop:text-xl">
            {
                navItems.map((navItem, index) => {
                    return <li key={index}>
                        <NavLink to={navItem.link} className={({ isActive }) => isActive ? `border-b border-secondary pb-1.1` : ''}>
                            {navItem.title}
                        </NavLink>
                    </li>
                })
            }
        </ul>
    )
}

export default NavItems
