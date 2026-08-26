import { Available, GameModel } from "../model/game";

const games = new Map<string, GameModel>([
    ["balanced-diet", new GameModel(
        "Balanced Diet",
        "balanced-diet",
        [
            new Available("Google Play", "https://play.google.com/store/apps/details?id=io.benic.balanceddiet2")
        ],
        "Get ready for an addictive balancing act! In Balanced Diet, you'll hop on a unicycle and navigate a charming pixel art world, all while trying to eat as much fruit as you can. The controls are simple, but the challenge is real. How long can you last before you lose your balance?"
    )],
    ["encaixy", new GameModel(
        "Encaixy",
        "encaixy",
        [
            new Available("Google Play", "https://play.google.com/store/apps/details?id=io.benic.encaixy")
        ],
        "Train your brain on this block puzzle!"
    )]
]);


export function loadGames(): GameModel[] {
    const allGames: GameModel[] = []
    
    games.values()
    for (const game of games.values()) {
        allGames.push(game);
    } 
    
    return allGames;
}

export function loadGame(slug: string): GameModel {
    const game = games.get(slug);
    if (!game) {
        throw "Game not found";
    }

    return game;
}