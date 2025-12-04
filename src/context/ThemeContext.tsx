import { createContext } from "react";
import type { ThemeInterface } from "../interfaces";

/**
 * @constant
 * @description React Context for managing the application's theme state (Dark/Light Mode)
 * It is initialized with default values that match the ThemeInterface structure
 */
const ThemeContext = createContext<ThemeInterface>({
    darkModeOn: false,
    setDarkModeOn: () => false
})

export default ThemeContext