import { cn } from "cn";
import { useEffect, useState } from "react";
import type { FixedLengthArray } from "type-fest";
import heroBase from "~/assets/images/hero-base.png";
import heroFloor1 from "~/assets/images/hero-floor-1.png";
import heroFloor2 from "~/assets/images/hero-floor-2.png";
import heroHighlights1 from "~/assets/images/hero-highlights-1.png";
import heroHighlights2 from "~/assets/images/hero-highlights-2.png";
import heroHighlights3 from "~/assets/images/hero-highlights-3.png";
import heroTorch1 from "~/assets/images/hero-torch-1.png";
import heroTorch2 from "~/assets/images/hero-torch-2.png";
import heroTorch3 from "~/assets/images/hero-torch-3.png";
import heroTorch4 from "~/assets/images/hero-torch-4.png";

const FPS = 15;

const timeline: FixedLengthArray<string, 3>[] = [
  [heroTorch1.src, heroFloor1.src, heroHighlights1.src],
  [heroTorch1.src, heroFloor1.src, heroHighlights1.src],
  [heroTorch1.src, heroFloor1.src, heroHighlights1.src],
  [heroTorch2.src, heroFloor1.src, heroHighlights1.src],
  [heroTorch2.src, heroFloor1.src, heroHighlights2.src],
  [heroTorch3.src, heroFloor1.src, heroHighlights2.src],
  [heroTorch3.src, heroFloor1.src, heroHighlights2.src],
  [heroTorch3.src, heroFloor1.src, heroHighlights2.src],
  [heroTorch4.src, heroFloor1.src, heroHighlights3.src],
  [heroTorch4.src, heroFloor1.src, heroHighlights3.src],
  [heroTorch4.src, heroFloor1.src, heroHighlights3.src],
  [heroTorch1.src, heroFloor2.src, heroHighlights3.src],
  [heroTorch1.src, heroFloor2.src, heroHighlights3.src],
  [heroTorch1.src, heroFloor2.src, heroHighlights2.src],
  [heroTorch2.src, heroFloor2.src, heroHighlights2.src],
  [heroTorch2.src, heroFloor2.src, heroHighlights2.src],
  [heroTorch3.src, heroFloor2.src, heroHighlights2.src],
  [heroTorch3.src, heroFloor2.src, heroHighlights1.src],
  [heroTorch3.src, heroFloor2.src, heroHighlights1.src],
  [heroTorch4.src, heroFloor2.src, heroHighlights1.src],
  [heroTorch4.src, heroFloor2.src, heroHighlights1.src],
  [heroTorch4.src, heroFloor2.src, heroHighlights1.src],
];

const images = [...new Set(timeline.flat())];

export const HomePageHeroImage: React.FC = () => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % timeline.length);
    }, 1000 / FPS);
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <img
        src={heroBase.src}
        alt="person exploring a cave with a torch"
        className="absolute inset-0 size-full object-cover object-left"
      />
      {images.map((image, index) => (
        <img
          aria-hidden
          key={index.toString()}
          src={image}
          className={cn("absolute inset-0 size-full object-cover object-left", {
            "opacity-0": !timeline[frame]?.includes(image),
          })}
        />
      ))}
    </>
  );
};
