import type { ISocialLinkItem } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";

const SocialButton = ({ text, icon, url, name }: ISocialLinkItem) => {
  return (
    <Link
      className="group flex items-center justify-between gap-4 border-b border-[var(--textColor20)] py-6 transition-colors duration-300 hover:bg-[var(--primaryColor5)] md:px-4"
      href={url}
      target="_blank"
    >
      <span className="flex items-center gap-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--textColor20)] text-lg text-[var(--textColor)] transition-colors duration-300 group-hover:border-[var(--primaryColor)] group-hover:text-[var(--primaryColor)]">
          {typeof icon === "string" ? (
            <Image
              src={icon}
              alt={`social-${text}`}
              width={100}
              height={100}
              className="h-5 w-5 aspect-square"
            />
          ) : (
            <FontAwesomeIcon icon={icon} />
          )}
        </span>
        <span className="flex flex-col">
          {name ? (
            <span className="font-mono-label text-[0.65rem] text-[var(--textColorLight)]">
              {name}
            </span>
          ) : null}
          <span className="font-display text-xl/7 font-semibold md:text-2xl/8">
            {text}
          </span>
        </span>
      </span>

      <span
        aria-hidden
        className="text-2xl text-[var(--textColorLight)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--primaryColor)]"
      >
        ↗
      </span>
    </Link>
  );
};

export default SocialButton;
