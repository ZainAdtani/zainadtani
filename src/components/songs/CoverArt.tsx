import type { CSSProperties } from "react";

/** Generated cover tile: the collection colors, with a record groove placed differently for each song. */
export function CoverArt({ colors, seed, className = "" }: { colors: [string, string]; seed: number; className?: string }) {
  const style = {
    "--cover-a": colors[0],
    "--cover-b": colors[1],
    "--cover-angle": `${(seed * 47 + 120) % 360}deg`,
    "--cover-x": `${18 + ((seed * 29) % 70)}%`,
    "--cover-y": `${18 + ((seed * 43) % 70)}%`,
  } as CSSProperties;
  return <span aria-hidden="true" className={`song-cover ${className}`} style={style} />;
}
