import type { HeroPropsInterface } from "../../../interfaces"

/**
 * @component
 * @description A simple Hero section component used to display a large, centered title
 * It features responsive text sizing across different breakpoints (mobile, tablet, desktop)
 * and uses horizontal borders to define its vertical space visually
 * @param {HeroPropsInterface} props - The component properties, specifically the title string
 * @returns {JSX.Element}
 */
const Hero = ({ title }: HeroPropsInterface) => {
  return (
    <div className=" border-y border-border mb-7.5 desktop:mx-28 ">
      <h1 className="desktop:text-11-xl tablet:text-10-xl text-7xl font-bold text-center my-7.5">{title}</h1>
    </div>
  )
}

export default Hero
