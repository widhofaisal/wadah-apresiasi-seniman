import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  instagramUrl?: string | null;
  tiktokUrl?: string | null;
  youtubeUrl?: string | null;
  facebookUrl?: string | null;
  className?: string;
  iconClassName?: string;
};

export function SocialLinks({
  instagramUrl,
  tiktokUrl,
  youtubeUrl,
  facebookUrl,
  className,
  iconClassName = "size-5",
}: SocialLinksProps) {
  const links = [
    { href: instagramUrl, label: "Instagram", Icon: FaInstagram },
    { href: tiktokUrl, label: "TikTok", Icon: FaTiktok },
    { href: youtubeUrl, label: "YouTube", Icon: FaYoutube },
    { href: facebookUrl, label: "Facebook", Icon: FaFacebook },
  ].filter((link): link is typeof link & { href: string } => Boolean(link.href));

  if (links.length === 0) return null;

  return (
    <div className={cn("flex items-center gap-4", className)}>
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="text-muted-foreground transition-colors hover:text-primary"
        >
          <Icon className={iconClassName} />
        </a>
      ))}
    </div>
  );
}
