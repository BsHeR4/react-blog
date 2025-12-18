import type { ButtonPropsInterface } from "../../interfaces"

/**
 * @component Button
 * @description A reusable, styled button component
 * Provides a consistent look with a violet background and hover effects
 * @param {ButtonPropsInterface} props - The props passed to the button component
 * @returns {JSX.Element} A styled HTML button element
 */
const Button = ({ title, className }: ButtonPropsInterface) => {
    return (
        <button className={`px-5 py-3 bg-violet text-white rounded-lg hover:bg-purple cursor-pointer ${className}`}>
            {title}
        </button>
    )
}

export default Button
