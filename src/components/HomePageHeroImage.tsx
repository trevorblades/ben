import type { ImageMetadata } from "astro";
import { useEffect, useState } from "react";
import type { FixedLengthArray } from "type-fest";
import heroBase from "~/assets/images/hero-base.png";
import heroFloor from "~/assets/images/hero-floor.png";
import heroHighlights from "~/assets/images/hero-highlights.png";
import heroTorch from "~/assets/images/hero-torch.png";

const FPS = 15;
const TOTAL_FRAMES = 22;

const createTimeline = (
  image: ImageMetadata,
  frames: FixedLengthArray<number, typeof TOTAL_FRAMES>,
) => {
  const divisor = image.width / image.height - 1;
  return frames.map((frame) => (frame / divisor) * 100);
};

const TORCH_TIMELINE = createTimeline(
  heroTorch,
  [
    0, 0, 0, 1, 1, 2, 2, 2, 3, 3, 3,
    //
    0, 0, 0, 1, 1, 2, 2, 2, 3, 3, 3,
  ],
);

const FLOOR_TIMELINE = createTimeline(
  heroFloor,
  [
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    //
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  ],
);

const HIGHLIGHTS_TIMELINE = createTimeline(
  heroHighlights,
  [
    0, 0, 0, 0,
    //
    1, 1, 1, 1,
    //
    2, 2, 2, 2, 2,
    //
    1, 1, 1, 1,
    //
    0, 0, 0, 0, 0,
  ],
);

export const HomePageHeroImage: React.FC = () => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % TOTAL_FRAMES);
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
        className="size-full object-cover object-left"
      />
      <div className="absolute inset-0 grid">
        <img
          aria-hidden
          src={heroFloor.src}
          className="col-start-1 row-start-1 size-full object-cover object-left"
          style={{
            objectPosition: `${FLOOR_TIMELINE[frame]}%`,
          }}
        />
        <img
          aria-hidden
          src={heroHighlights.src}
          className="col-start-1 row-start-1 size-full object-cover"
          style={{
            objectPosition: `${HIGHLIGHTS_TIMELINE[frame]}%`,
          }}
        />
        <img
          aria-hidden
          src={heroTorch.src}
          className="col-start-1 row-start-1 size-full object-cover object-left"
          style={{
            objectPosition: `${TORCH_TIMELINE[frame]}%`,
          }}
        />
      </div>
    </>
  );
};
