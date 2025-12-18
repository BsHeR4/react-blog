const Footer = () => {
    return (
        <footer className="flex flex-col-reverse items-center tablet:flex-row gap-3.5 pb-7.5 pt-15 text-xl text-secondary white-spacing">
            <span>© {new Date().getFullYear()}</span>
            <a>Twitter</a>
            <a>LinkedIn</a>
            <a>Email</a>
            <span>RSS feed</span>
            <span>Add to Feedly</span>
        </footer>
    )
}

export default Footer
