"use client";

import Image from "next/image";
import { GalleryVideoEmbed } from "@/components/public/gallery-video-embed";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export type GalleryGridItem = {
  id: string;
  type: "PHOTO" | "VIDEO";
  title: string;
  imagePath: string | null;
  videoUrl: string | null;
  caption: string | null;
};

export function GalleryGrid({ items }: { items: GalleryGridItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.id} className="group relative aspect-square overflow-hidden bg-muted">
          {item.type === "PHOTO" && item.imagePath ? (
            <Dialog>
              <DialogTrigger
                className="relative block size-full cursor-pointer"
                aria-label={`Lihat foto: ${item.title}`}
              >
                <Image
                  src={item.imagePath}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform hover:scale-105"
                />
              </DialogTrigger>
              <DialogContent className="sm:max-w-3xl">
                <DialogTitle className="sr-only">{item.title}</DialogTitle>
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
                  <Image
                    src={item.imagePath}
                    alt={item.title}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </div>
                {item.caption ? (
                  <p className="text-sm text-muted-foreground">{item.caption}</p>
                ) : null}
              </DialogContent>
            </Dialog>
          ) : item.type === "VIDEO" && item.videoUrl ? (
            <GalleryVideoEmbed videoUrl={item.videoUrl} title={item.title} />
          ) : null}
        </div>
      ))}
    </div>
  );
}
