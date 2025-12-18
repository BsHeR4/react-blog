import { Link } from "react-router-dom"
import Button from "../components/Button/Button"
import Input from "../components/Input/Input"
import type { NewlattersInterface } from "../interfaces"

/**
 * @component Newsletters
 * @description Renders a newsletter subscription section with responsive layout.
 * Ensures the privacy text aligns with the input field on desktop while maintaining a centered look.
 * @param {NewslettersInterface} props - The content properties for the newsletter section.
 * @returns {JSX.Element} A responsive newsletter CTA.
 */
const Newslatters = ({ header, subheader, description }: NewlattersInterface) => {
    return (
        <div className="text-center">
            <span className="text-violet font-semibold text-sm">
                {subheader}
            </span>
            <h2 className="font-semibold text-5xl pb-6 pt-3 text-secondary">
                {header}
            </h2>
            <p className="text-gray-text text-xl pb-10">
                {description}
            </p>

            <div className="flex flex-col items-center w-full">
                <form
                    className="w-full flex flex-col items-center"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <div className="flex flex-col tablet:flex-row gap-4 w-full justify-center items-stretch tablet:items-start">
                        <div className="flex flex-col items-start w-full tablet:w-auto">
                            <Input
                                name="email"
                                placeholder="Enter your email"
                                type="email"
                                className="w-full tablet:w-[360px]"
                            />

                            <p className="hidden tablet:block text-start text-gray-text text-sm pt-2">
                                We care about your data in our{" "}
                                <Link className="link" to={'/privacy-policy'}>
                                    privacy policy
                                </Link>
                            </p>
                        </div>

                        <Button title="Subscribe"/>
                    </div>

                    <p className="tablet:hidden text-center text-gray-text text-sm pt-4">
                        We care about your data in our{" "}
                        <Link className="link" to={'/privacy-policy'}>
                            privacy policy
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default Newslatters