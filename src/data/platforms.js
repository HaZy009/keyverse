import pcImage from "../assets/images/pc.jpg";
import psImage from "../assets/images/ps5.jpg";
import xboxImage from "../assets/images/xbox.png";
import switchImage from "../assets/images/switch.jpg";

import pcHero from "../assets/images/pc-hero.jpg";
import playstationHero from "../assets/images/playstation-hero.jpg";
import xboxHero from "../assets/images/xbox-hero.jpg";
import nintendoHero from "../assets/images/nintendo-hero.jpg";

const platforms = [
  {
    id: "pc",
    label: "PC",
    title: "PC Games",
    description: "Steam, Epic Games, EA App & Ubisoft Connect keys",
    homeSubtitle: "Steam, Epic & more",
    route: "/pc",
    image: pcImage,
    hero: pcHero,
  },
  {
    id: "playstation",
    label: "PlayStation",
    title: "PlayStation",
    description: "PS4 & PS5 digital keys",
    homeSubtitle: "PS4 & PS5 Keys",
    route: "/playstation",
    image: psImage,
    hero: playstationHero,
  },
  {
    id: "xbox",
    label: "Xbox",
    title: "Xbox",
    description: "Xbox Series X|S & Xbox One digital keys",
    homeSubtitle: "Xbox Digital Games",
    route: "/xbox",
    image: xboxImage,
    hero: xboxHero,
  },
  {
    id: "nintendo",
    label: "Nintendo",
    title: "Nintendo Switch",
    description: "Nintendo Switch digital game codes",
    homeSubtitle: "Switch Digital Games",
    route: "/nintendo",
    image: switchImage,
    hero: nintendoHero,
  },
];

export default platforms;
