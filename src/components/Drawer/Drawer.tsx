import { useState } from "react";
import { FiMenu } from "react-icons/fi";
import { IoIosClose } from "react-icons/io";
import NavItems from "../NavItems/NavItems";
import ThemeButton from "../ThemeButton/ThemeButton";
import type { navPropsInterface } from "../../interfaces";

/**
 * @component
 * @description The Drawer component visible only on screens smaller than the tablet breakpoint
 * It provides a button to open the side menu which contains navigation items and the theme toggle button
 * @param {navPropsInterface} props - Component properties including the title and navigation items
 * @returns {JSX.Element}
 */
const Drawer = ({ title, navItems }: navPropsInterface) => {


    /**
     * @property {boolean} open - State determining if the drawer menu is open or closed
     * @property {React.Dispatch<React.SetStateAction<boolean>>} setOpen - Function to update the open state
     */
    const [open, setOpen] = useState(false)

    return (
        <>
            <div className="block tablet:hidden">
                <div className={`${open ? 'block' : 'hidden'} flex flex-col justify-center text-center items-center gap-13 bg-primary w-full h-full absolute start-0 top-0`}>
                    <h1 className="font-semibold text-lg desktop:text-xl">{title}</h1>
                    <div className="flex flex-col items-center justify-center gap-5">
                        <NavItems navItems={navItems} />
                        <ThemeButton />
                    </div>
                    <IoIosClose className="absolute left-2/4 bottom-0 text-3.5xl mb-5 cursor-pointer" onClick={() => setOpen(!open)} />
                </div>
                <FiMenu className="text-3.5xl text-secondary cursor-pointer" onClick={() => setOpen(!open)} />
            </div>
        </>
    )
}

export default Drawer
