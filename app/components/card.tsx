export default function Card({ children, className }: Readonly<{
    children: React.ReactNode;
    className?: string
}>) {
    className = className || ""
    className += " mx-6 my-4 shadow-md/30 rounded-md"
    return (
        <div className={className}>
            {children}
        </div>
    )
}