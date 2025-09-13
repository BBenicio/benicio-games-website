import Banner from "./components/banner";
import Title from "./components/title";
import GameCard from "./components/game_card";
import PersonCard from "./components/person_card";
import Button from "./components/button";
import { GameModel } from "./model/game";
import Developer from "./model/developer";
import { loadGames } from "./data_source/game";
import { loadDevelopers } from "./data_source/developer";

// function loadGames(): GameModel[] {
//   return [
//     new GameModel(
//       "Balanced Diet",
//       "/icons/balanced_diet.png",
//       "/balanced-diet",
//       [
//         new Available("Google Play", "https://play.google.com/store/apps/details?id=io.benic.balanceddiet2")
//       ]
//     )
//   ]
// }

// function loadDevelopers(): Developer[] {
//   return [
//     new Developer(
//       "/photos/bruno.jpg",
//       "Hi! I'm Bruno, a developer with a passion for games."
//     )
//   ]
// }

export default function Home() {
  // Header
  // Content
  // Footer
  return (
    <>
      <Banner game="balanced-diet" />

      <div className="md:flex md:flex-row">
        <div className="md:w-full">
        <Title title="Games" />
        { loadGames().map((game: GameModel) =>
          <GameCard icon={game.icon} title={game.title} available={game.available} href={game.href} key={game.slug} />
        ) }
        </div>
        
        <div className="md:w-full">
          <Title title="About Me"/>
          { loadDevelopers().map((dev: Developer) =>
            <PersonCard photo={dev.photo} intro={dev.introduction} key={dev.photo} />
          ) }

          <Title title="Contact" />
          <Button href="https://forms.gle/euUsreut7frqXzuc7" text="Go to the contact form" />
        </div>
      </div>
    </>
  );
}
