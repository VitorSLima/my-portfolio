import type { KeyboardEvent } from "react";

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
