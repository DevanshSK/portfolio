"use client";
import { useEffect } from "react";
import type { RefObject } from "react";
import type { GlassConfig } from "@/lib/liquidglass";

type GlassTarget = {
  ref: RefObject<HTMLElement | null>;
  config: Partial<GlassConfig>;
};

/**
 * Initialises a small, self-contained LiquidGlass scene for the given root.
 * The root must contain a background sibling and the glass element(s) as
 * direct children.
 */
export function useLiquidGlass(
  rootRef: RefObject<HTMLElement | null>,
  glassTargets: GlassTarget[]
) {
  const configKey = JSON.stringify(glassTargets.map((target) => target.config));

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    let instance: { destroy: () => void } | null = null;

    const init = async () => {
      const root = rootRef.current;
      const elements = glassTargets
        .map((target) => target.ref.current)
        .filter((element): element is HTMLElement => Boolean(element));

      if (!root || elements.length !== glassTargets.length) return;

      glassTargets.forEach((target) => {
        if (target.ref.current) {
          target.ref.current.dataset.config = JSON.stringify(target.config);
        }
      });

      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      if (cancelled) return;

      const { LiquidGlass } = await import("@/lib/liquidglass");
      if (cancelled) return;

      instance = (await LiquidGlass.init({
        root,
        glassElements: elements,
      })) as unknown as { destroy: () => void };

      if (cancelled) {
        instance.destroy();
        instance = null;
      }
    };

    init().catch((error) => {
      console.warn("LiquidGlass initialisation failed:", error);
    });

    return () => {
      cancelled = true;
      instance?.destroy();
    };
    // Re-initialise only when the serialisable glass configuration changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configKey]);
}
