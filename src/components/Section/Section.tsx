import type React from "react"
import type { SectionPropsInterface } from "../../interfaces"


/**
 * @component
 * @description A reusable container component for defining distinct sections on a page
 * It applies consistent horizontal padding (`white-spacing`) and displays a title
 * @param {SectionPropsInterface} props - The component properties
 * @returns {JSX.Element}
 */
const Section = ({ title, children }: SectionPropsInterface) => {
    return (
        <section className="white-spacing">
            <h2 className="text-2xl font-semibold pb-8">{title}</h2>
            {children}
        </section>
    )
}

export default Section
