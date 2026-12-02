"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import pleinAir1 from "@/assets/cursus/plein-air-1.jpg";
import pleinAir2 from "@/assets/cursus/plein-air-2.jpg";
import cursus6064 from "@/assets/cursus/cursus-6064.jpg";
import cursus6066 from "@/assets/cursus/cursus-6066.jpg";
import cursus6069 from "@/assets/cursus/cursus-6069.jpg";
import cursus6071 from "@/assets/cursus/cursus-6071.jpg";
import cursus6072 from "@/assets/cursus/cursus-6072.jpg";

type Slide = { src: StaticImageData; alt: string };

const slides: Slide[] = [
  {
    src: cursus6064,
    alt: "Cursist schildert een portretstudie naar Rembrandt aan de ezel",
  },
  { src: pleinAir2, alt: "Plein-air schilderen op locatie met de cursusgroep" },
  {
    src: cursus6066,
    alt: "Cursist werkt een portret naar Rembrandt uit met een fijn penseel",
  },
  {
    src: cursus6069,
    alt: "Cursist naast zijn voltooide portretstudie op de ezel",
  },
  {
    src: cursus6071,
    alt: "Portret in bruine onderschildering naast het voorbeeld",
  },
  {
    src: pleinAir1,
    alt: "Cursisten schilderen in de buitenlucht tijdens een plein-airsessie",
  },
  {
    src: cursus6072,
    alt: "Cursist met palet werkt aan een portret in het atelier",
  },
];

const kenburns = ["kenburns-a", "kenburns-b", "kenburns-c"];
const AUTOPLAY_MS = 6000;
const TALLEST_RATIO = Math.min(
  ...slides.map((s) => s.src.width / s.src.height),
);

/**
 * Self-running slideshow: photos crossfade, and the frame eases to the
 * aspect ratio of the incoming photo so portrait and landscape shots are
 * both shown whole. No controls.
 */
export function CourseCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, []);

  const { width, height } = slides[index].src;
  const ratio = width / height;

  return (
    // Fixed box sized for the tallest photo (capped at 85% of the screen
    // height), so the page around it never moves. The frame inside eases
    // to each photo's ratio; cq units refer to this box.
    <div
      aria-label="Impressie van de cursus"
      className="relative flex w-full items-center justify-center [container-type:size]"
      style={{ aspectRatio: TALLEST_RATIO, maxHeight: "85svh" }}
    >
      <div
        className="relative overflow-hidden rounded-xl border border-line bg-mist transition-[width,height] duration-[1400ms] ease-in-out motion-reduce:transition-none"
        style={{
          width: `min(100cqw, ${ratio} * 100cqh)`,
          height: `min(100cqh, 100cqw / ${ratio})`,
        }}
      >
        {slides.map((slide, i) => {
          const current = i === index;
          return (
            <div
              key={slide.alt}
              aria-hidden={!current}
              className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out motion-reduce:transition-none ${
                current ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                placeholder="blur"
                priority={i === 0}
                className={`object-cover ${kenburns[i % kenburns.length]}`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
