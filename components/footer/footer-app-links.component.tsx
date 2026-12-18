import Link from "next/link";
import Image from "next/image";
// types
import type { FC } from "react";

// const
import { APP_DOWNLOAD_URL } from "@/constants/common.constant";

export const app_links = [
  {
    name: "Download on the App Store",
    href: APP_DOWNLOAD_URL.ios,
    src: "/footer/app-store/app-store.svg",
    width: 120,
    height: 40,
  },
  {
    name: "Get it on Google Play",
    href: APP_DOWNLOAD_URL.android,
    src: "/footer/app-store/google-play.png",
    width: 570,
    height: 172,
  },
];

const FooterAppLinks: FC = () => {
  return (
    <div className="mt-6 space-y-3">
      <h4 className="text-background-foreground font-semibold uppercase">
        Download App
      </h4>
      <div className="flex flex-wrap items-center gap-3">
        {app_links.map(({ name, href, src, width, height }) => (
          <Link
            key={name}
            href={href}
            aria-label={name}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src={src}
              alt={name}
              width={width}
              height={height}
              className="h-10 w-auto"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};
export default FooterAppLinks;
