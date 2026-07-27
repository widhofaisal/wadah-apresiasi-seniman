export function MapEmbed({ src }: { src: string }) {
  return (
    <div className="aspect-video w-full overflow-hidden border border-border">
      <iframe
        src={src}
        className="size-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Lokasi WAPRES di Google Maps"
      />
    </div>
  );
}
