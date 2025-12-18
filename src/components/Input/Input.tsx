import type { InputInterface } from '../../interfaces'

/**
 * @component Input
 * @description A flexible and reusable input component styled with Tailwind CSS.
 * It provides consistent UI patterns for forms while allowing for custom styling overrides.
 * * @param {InputInterface} props - The properties passed to the component.
 * @returns {JSX.Element} A pre-styled HTML input element.
 */
const Input = ({ name, type, required = true, placeholder, className }: InputInterface) => {
    return (
        <input
            name={name}
            type={type}
            required={required}
            placeholder={placeholder ? placeholder : ''}
            className={`block w-full shadow-xs rounded-md bg-white pl-4 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 placeholder:text-base focus:outline-2 focus:-outline-offset-2 focus:outline-violet sm:text-sm/6 ${className}`}
        />
    )
}

export default Input
