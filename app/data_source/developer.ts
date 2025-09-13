import Developer from "../model/developer";

export function loadDevelopers(): Developer[] {
  return [
    new Developer(
      "/photos/bruno.jpg",
      "Hi! I'm Bruno, a developer with a passion for games."
    )
  ]
}