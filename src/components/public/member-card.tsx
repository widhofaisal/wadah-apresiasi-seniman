import { User } from "lucide-react";
import Image from "next/image";

export type MemberCardItem = {
  name: string;
  position: string;
  photo: string | null;
  bio?: string | null;
};

export function MemberCard({ member }: { member: MemberCardItem }) {
  return (
    <figure className="group">
      <div className="relative aspect-3/4 w-full overflow-hidden bg-primary">
        {member.photo ? (
          <>
            <Image
              src={member.photo}
              alt={member.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover grayscale transition-all duration-[900ms] ease-out group-hover:scale-[1.05] group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-primary/25 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" />
          </>
        ) : (
          <div className="flex size-full items-center justify-center text-primary-foreground/25">
            <User className="size-14" strokeWidth={1.25} />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
      </div>

      <figcaption className="pt-4">
        <p className="text-[0.62rem] font-semibold tracking-[0.24em] text-primary uppercase">
          {member.position}
        </p>
        <p className="font-heading mt-1.5 text-lg leading-tight font-semibold">{member.name}</p>
        {member.bio ? (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {member.bio}
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}
