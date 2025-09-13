import Link from "next/link";

export default function Banner({ game }: { game: string }) {
    return (
        <Link href="/">
            <div className="relative w-full">
                <div className="absolute h-30 md:h-40 w-full bg-black/30">
                    <h1 className="absolute top-1/2 left-1/2 -translate-1/2 text-xl sm:text-3xl text-white text-shadow-sm/100 text-shadow-black" >Benicio Games</h1>
                </div>
            </div>
            {/* <div className="relative">
                <div className="absolute h-full w-full mt-10 text-center">
                    <h1 className="inline-block text-3xl text-white text-shadow-[0_0_4px_black]" >Benicio Games</h1>
                </div>
            </div> */}
            <img
                src={`/banners/${game}.png`}
                alt={`Banner displaying the highlighted game ${game}`}
                className="w-full h-30 md:h-40 object-cover"
            />
        </Link>
    )
}