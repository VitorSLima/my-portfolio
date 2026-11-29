import type { KeyboardEvent } from "react";

export function getScrollSlideIndex(track: HTMLElement | null, total: number): number | null {
  if (!track || track.clientWidth === 0 || total <= 0) return null;
  const raw = Math.round(track.scrollLeft / track.clientWidth);
  return Math.max(0, Math.min(total - 1, raw));
}

export function handleCarouselKeyDown(
  e: KeyboardEvent<HTMLElement>,
  current: number,
  total: number,
  goTo: (index: number) => void,
) {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    goTo(current - 1);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    goTo(current + 1);
  } else if (e.key === "Home") {
    e.preventDefault();
    goTo(0);
  } else if (e.key === "End") {
    e.preventDefault();
    goTo(total - 1);
  }
}
