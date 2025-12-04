import { useContext } from "react"
import { LuSunDim } from "react-icons/lu";
import { CiDark } from "react-icons/ci";
import ThemeContext from "../../context/ThemeContext";

/**
 * @component
 * @description Theme Toggle Button component to switch between Dark and Light mode
 * It consumes the ThemeContext to read the current state and trigger the theme change function
 * @returns {JSX.Element}
 */
const ThemeButton = () => {

    /**
     * @property {boolean} darkModeOn - State indicating if Dark Mode is active
     * @property {function} setDarkModeOn - Function to toggle the dark mode state
     */
    const { darkModeOn, setDarkModeOn } = useContext(ThemeContext)

    return (
        <button
            className={`theme-button`}
            onClick={() => setDarkModeOn(!darkModeOn)}>

            <div className="rounded-full bg-primary w-6 h-6">
            </div>
            {darkModeOn ? <CiDark /> : <LuSunDim />}
        </button>
    )
}

export default ThemeButton
