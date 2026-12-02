"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import pleinAir1 from "@/assets/cursus/plein-air-1.jpg";
import pleinAir2 from "@/assets/cursus/plein-air-2.jpg";
import portret1 from "@/assets/cursus/portret-1.jpg";
import cursus6064 from "@/assets/cursus/cursus-6064.jpg";
import cursus6066 from "@/assets/cursus/cursus-6066.jpg";
import cursus6069 from "@/assets/cursus/cursus-6069.jpg";
import cursus6071 from "@/assets/cursus/cursus-6071.jpg";
import cursus6072 from "@/assets/cursus/cursus-6072.jpg";

type Slide = { src: StaticImageData; alt: string };

const slides: Slide[] = [
  { src: cursus6064, alt: "Cursist schildert een portretstudie naar Rembrandt aan de ezel" },
  { src: pleinAir2, alt: "Plein-air schilderen op locatie met de cursusgroep" },
  { src: cursus6066, alt: "Cursist werkt een portret naar Rembrandt uit met een fijn penseel" },
  { src: cursus6069, alt: "Cursist naast zijn voltooide portretstudie op de ezel" },
  { src: portret1, alt: "Portretstudie geschilderd tijdens de cursus" },
  { src: cursus6071, alt: "Portret in bruine onderschildering naast het voorbeeld" },
  { src: pleinAir1, alt: "Cursisten schilderen in de buitenlucht tijdens een plein-airsessie" },
  { src: cursus6072, alt: "Cursist met palet werkt aan een portret in het atelier" },
];

const kenburns = ["kenburns-a", "kenburns-b", "kenburns-c"];
const AUTOPLAY_MS = 6000;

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

  return (
    <div
      aria-label="Impressie van de cursus"
      className="relative mx-auto overflow-hidden rounded-xl border border-line bg-mist transition-[max-width] duration-[1400ms] ease-in-out motion-reduce:transition-none"
      // Keep tall portrait shots within the screen: narrow the frame instead.
      style={{ maxWidth: `calc(85svh * ${width / height})` }}
    >
      {/* Padding in % follows the width, so this sets the frame's ratio and
          transitions smoothly (unlike aspect-ratio). */}
      <div
        aria-hidden
        className="transition-[padding] duration-[1400ms] ease-in-out motion-reduce:transition-none"
        style={{ paddingTop: `${(height / width) * 100}%` }}
      />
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
  );
}
