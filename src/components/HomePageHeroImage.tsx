import { useEffect, useState } from "react";
import hero from "~/assets/images/hero.png";
import heroBase from "~/assets/images/hero-base.png";
import heroFloor from "~/assets/images/hero-floor.png";
import heroHighlights from "~/assets/images/hero-highlights.png";
import heroTorch from "~/assets/images/hero-torch.png";

const FPS = 15;

const TORCH_FRAMES = heroTorch.width / heroTorch.height;
const TORCH_SEQUENCE = [0, 0, 0, 1, 1, 2, 2, 2, 3, 3, 3];
const TORCH_TIMELINE = [...TORCH_SEQUENCE, ...TORCH_SEQUENCE].map(
  (frame) => (frame / (TORCH_FRAMES - 1)) * 100,
);

const FLOOR_TIMELINE = [
  ...Array.from({ length: 11 }, () => 0),
  ...Array.from({ length: 11 }, () => 100),
];

const HIGHLIGHTS_FRAMES = heroHighlights.width / heroHighlights.height;
const HIGHLIGHTS_TIMELINE = [
  0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 0, 0, 0, 0,
].map((frame) => (frame / (HIGHLIGHTS_FRAMES - 1)) * 100);

const TIMELINE_LENGTH = Math.max(TORCH_TIMELINE.length, FLOOR_TIMELINE.length);

export const HomePageHeroImage: React.FC = () => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % TIMELINE_LENGTH);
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
