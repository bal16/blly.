import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

import type { HeaderSkin } from "./variants";

// 0.5 ≈ 50sv: scroll point where the hero frame is fully flat — island afterwards.
const ISLAND_AT = 0.5;

// Shell only applies on pages that have the frame system.
const FRAMED_PATH_PREFIX = "/home";

export function useHeaderSkin(): HeaderSkin {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onFramedPage = pathname.startsWith(FRAMED_PATH_PREFIX);
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    const update = () => setScrolledPast(window.scrollY > window.innerHeight * ISLAND_AT);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return !onFramedPage || scrolledPast ? "island" : "shell";
}
