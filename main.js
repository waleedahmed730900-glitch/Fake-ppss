import { Game } from "./Game.js?v=ipad-touch-fix-3";

// Detect iPad/iPhone touch input independently of CSS pointer media queries.
const touchDevice =
  (navigator.maxTouchPoints || 0) > 0 ||
  "ontouchstart" in window ||
  window.innerWidth <= 1200;

if (touchDevice) {
  document.documentElement.classList.add("touch-device");
}

const canvas = document.querySelector("#game-canvas");
const game = new Game(canvas);
game.start();
