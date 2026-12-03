import { Game } from "./Game.js";

const canvas = document.querySelector("#game-canvas");
const game = new Game(canvas);
game.start();
