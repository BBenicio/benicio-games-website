import Link from "next/link";

export default function Button({ text, href, className }: Readonly<{
    text: string;
    href: string
    className?: string
}>) {
    className = className || ""
    className += " block bg-(--accent) w-full h-12 p-2 text-center align-baseline rounded-md"
    return (
        <div className="m-4 pb-2">
            <Link className={className} href={href}>
                <span className="align-middle">{text}</span>
            </Link>
        </div>
    )
}