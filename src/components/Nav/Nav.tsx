import type { navPropsInterface } from "../../interfaces"
import Drawer from "../Drawer/Drawer"
import NavItems from "../NavItems/NavItems"
import ThemeButton from "../ThemeButton/ThemeButton"

/**
 * @component
 * @description The main Navigation Bar (Nav) component for the application
 * It displays the application title, navigation links, and theme toggle button
 * for tablet and desktop views and uses the Drawer component for mobile view
 * @param {navPropsInterface} props - Component properties including the title and navigation items array
 * @returns {JSX.Element}
 */
const Nav = ({ title, navItems }: navPropsInterface) => {
    return (
        <nav className="flex justify-between items-center py-6 tablet:py-7 desktop:py-7.5 white-spacing">
            <h1 className="font-semibold text-lg desktop:text-xl">{title}</h1>
            <div className="hidden tablet:flex items-center gap-3.5">
                <NavItems navItems={navItems} />
                <ThemeButton />
            </div>
            <Drawer title={title} navItems={navItems} />
        </nav>
    )
}

export default Nav
