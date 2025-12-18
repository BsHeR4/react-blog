import { Outlet } from "react-router-dom"
import Nav from "./components/Nav/Nav"
import { useState } from "react"
import ThemeContext from "./context/ThemeContext"
import navbarData from "./consts/navbar"
import Footer from "./shared-sections/Footer"

/**
 * @component
 * @description The main application component (Root Component)
 * It manages the global theme state (Dark/Light Mode) and provides it via ThemeContext
 * It defines the base page structure, including the navigation bar (Nav), Footer and the main content area (Outlet)
 * @returns {JSX.Element}
 */
function App() {

  /**
   * @property {boolean} darkModeOn - The main state for the dark mode status
   */
  const [darkModeOn, setDarkModeOn] = useState(false)

  return (
    <ThemeContext.Provider value={{ darkModeOn, setDarkModeOn }}>
      <div data-theme={darkModeOn ? "dark" : "light"} className={`${darkModeOn && "dark"} font-display bg-primary text-secondary`}>
        <Nav title={navbarData.title} navItems={navbarData.navItems} />
        <Outlet />
        <Footer />
      </div>
    </ThemeContext.Provider>
  )
}

export default App
