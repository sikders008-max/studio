"use client";

import Image from "next/image"
import { ShuttlecockIcon } from "@/components/icons/shuttlecock-icon";

const galleryImages = [
  { src: "https://placehold.co/500x700.png", alt: "Player serves during a match", hint: "badminton serve" },
  { src: "https://placehold.co/500x500.png", alt: "Team celebrating a win", hint: "badminton team" },
  { src: "https://placehold.co/500x800.png", alt: "A dramatic lunge for the shuttlecock", hint: "badminton action" },
  { src: "https://placehold.co/500x600.png", alt: "Doubles partners in sync", hint: "badminton doubles" },
  { src: "https://placehold.co/500x750.png", alt: "A powerful smash shot", hint: "badminton action" },
  { src: "https://placehold.co/500x550.png", alt: "Junior players in a training session", hint: "badminton coaching" },
  { src: "https://placehold.co/500x650.png", alt: "Audience watching a final match", hint: "badminton tournament" },
  { src: "https://placehold.co/500x850.png", alt: "A player posing with a trophy", hint: "badminton winner" },
  { src: "https://placehold.co/500x450.png", alt: "Close-up of badminton rackets", hint: "badminton equipment" },
  { src: "https://placehold.co/500x900.png", alt: "High-angle shot of a badminton court", hint: "badminton court" },
  { src: "https://placehold.co/500x600.png", alt: "A focused player waiting for a serve", hint: "badminton player" },
  { src: "https://placehold.co/500x700.png", alt: "A friendly match between members", hint: "badminton community" },
];

export default function GalleryPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <div className="flex items-center justify-center mb-4">
            <ShuttlecockIcon className="h-10 w-10 text-primary mr-3" />
            <h1 className="section-title">Event Gallery</h1>
        </div>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          A glimpse into the action, community, and memorable moments from our events.
        </p>
      </header>
      
      <div className="masonry-grid">
        {galleryImages.map((image, index) => (
          <div key={index} className="masonry-item group relative overflow-hidden rounded-lg shadow-lg">
            <Image
              src={image.src}
              alt={image.alt}
              width={500}
              height={700}
              className="w-full h-auto object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              data-ai-hint={image.hint}
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <p className="absolute bottom-0 left-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                {image.alt}
            </p>
          </div>
        ))}
      </div>

      <style jsx>{`
        .masonry-grid {
          column-count: 1;
          column-gap: 1.5rem;
        }
        @media (min-width: 640px) {
          .masonry-grid {
            column-count: 2;
          }
        }
        @media (min-width: 1024px) {
          .masonry-grid {
            column-count: 3;
          }
        }
        @media (min-width: 1280px) {
          .masonry-grid {
            column-count: 4;
          }
        }
        .masonry-item {
          display: inline-block;
          margin-bottom: 1.5rem;
          width: 100%;
        }
      `}</style>
    </div>
  )
}
