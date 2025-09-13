export default function Title({ title } : {title: string}) {
    return (
        <h1 className="ml-2 mt-4 text-xl font-bold">
            {title}
        </h1>
    )
}