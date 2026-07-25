export type ResearchNote = {
  title: string;
  text: string;
  icon: "sun" | "water" | "hands";
};

export const terroirResearch: ResearchNote[] = [
  {
    title: "Un terroir du Sud tunisien",
    text: "Omrasn s'inscrit dans le paysage de Tataouine : un environnement sec où la saison, l'eau et les méthodes de culture comptent dans la qualité des récoltes.",
    icon: "sun",
  },
  {
    title: "L'eau comme ressource précieuse",
    text: "Nous privilégions un approvisionnement responsable et une préparation en petites quantités, afin de respecter les ressources locales et la fraîcheur des produits.",
    icon: "water",
  },
  {
    title: "Savoir-faire et traçabilité",
    text: "Chaque référence de notre catalogue est décrite par son origine, son format et ses engagements de préparation pour vous aider à commander en toute confiance.",
    icon: "hands",
  },
];
