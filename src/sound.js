import musicFile from "./assets/Music.mp3";
import hoverFile from "./assets/Hover.wav";
import selectFile from "./assets/Select.wav";
import backFile from "./assets/Back.wav";

const music = new Audio(musicFile);
music.loop = true;
music.volume = 0.35;

export function startMusic() {
  music.play().catch(() => {});
}

function playEffect(file, volume) {
  const a = new Audio(file);
  a.volume = volume;
  a.play().catch(() => {});
}

export const playHover = () => playEffect(hoverFile, 0.5);
export const playSelect = () => playEffect(selectFile, 0.7);
export const playBack = () => playEffect(backFile, 0.6);
