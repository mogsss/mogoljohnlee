import react from "./assets/tech/react.svg";
import laravel from "./assets/tech/laravel.svg";
import php from "./assets/tech/php.svg";
import mysql from "./assets/tech/mysql.svg";
import javascript from "./assets/tech/javascript.svg";
import tailwind from "./assets/tech/tailwindcss.svg";
import typescript from "./assets/tech/typescript.svg";
import expo from "./assets/tech/expo.svg";

const icons = {
  React: react,
  "React Native": react,
  Laravel: laravel,
  PHP: php,
  MySQL: mysql,
  JavaScript: javascript,
  "Tailwind CSS": tailwind,
  TypeScript: typescript,
  Expo: expo,
};

export default function TechnologyIcon({ name }) {
  if (!icons[name]) return null;
  return (
    <img
      className={`tech-icon${name === "Expo" ? " tech-icon-light" : ""}`}
      src={icons[name]}
      alt=""
      aria-hidden="true"
      width="24"
      height="24"
    />
  );
}
