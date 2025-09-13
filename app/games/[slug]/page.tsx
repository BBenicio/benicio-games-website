import GameCard from "@/app/components/game_card";
import { loadGame, loadGames } from "../../data_source/game";
import { GameModel } from "@/app/model/game";
import Banner from "@/app/components/banner";
import Button from "@/app/components/button";

export default async function Game({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const game = loadGame(slug);

    return (
        <>
            <Banner game={game.slug} />
            <GameCard icon={game.icon} title={game.title} available={game.available} href={game.href} />
            <div className="mx-6 my-4">
                <img src={game.screenshot} className="rounded-md" />
            </div>
            <p className="mx-6 my-4">
                {game.description}
            </p>
            { game.available && <Button text={"Play Now!"} href={game.available[0].url} />}

            <hr />
            <iframe id="privacy" src={`/privacy/${game.slug}.html`} className="w-full" />
        </>
    )
}

export function generateStaticParams() {
    const games = loadGames();
    return games.map((game: GameModel) => ({ slug: game.slug }));
}