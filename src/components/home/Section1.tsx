import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ConstrainedBox from "@/components/core/constrained-box";
import ResponsiveBox from "@/components/core/ResponsiveBox";
import { FlipWords } from "@/components/common/FlipWords";
import socialLinks from "@/data/socialLinks";
import TalkButton from "./ui/TalkButton";

const HomeSection1 = ({ id }: Readonly<{ id: string }>) => {
  return (
    <ResponsiveBox
      classNames="bg-[var(--bgColor)] min-h-screen justify-center"
      id={id}
    >
      <div
        aria-hidden
        className="hero_glow pointer-events-none absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full"
      />

      <ConstrainedBox classNames="px-6 pt-28 pb-10 z-20 gap-10">
        <div className="reveal_up flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--primaryColor)] opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--primaryColor)]" />
          </span>
          <span className="font-mono-label text-xs text-[var(--textColorLight)]">
            Open for freelance &amp; collaboration
          </span>
        </div>

        <h1
          className="reveal_up font-display text-6xl/[0.95] font-extrabold tracking-tighter sm:text-7xl/[0.95] md:text-8xl/[0.95] lg:text-[9rem]/[0.92]"
          style={{ animationDelay: "120ms" }}
        >
          Rivaldo
          <br />
          <span className="text-edge-outline text-transparent [-webkit-text-stroke:1.5px_var(--textColor60)]">
            Rizky
          </span>{" "}
          <span className="text-[var(--primaryColor)]">Habibie.</span>
        </h1>

        <div
          className="reveal_up flex max-w-2xl flex-col gap-2 text-lg/8 text-[var(--textColorLight)] md:text-xl/8"
          style={{ animationDelay: "240ms" }}
        >
          <p className="flex flex-wrap items-center gap-x-2">
            <span>I work as a</span>
            <FlipWords
              words={["Web Developer", "Frontend Developer", "System Analyst"]}
              className="!px-0 font-semibold text-[var(--textColor)]"
            />
          </p>
          <p>
            turning ideas into clean, fast and thoughtful interfaces.
          </p>
        </div>

        <div className="reveal_up" style={{ animationDelay: "360ms" }}>
          <TalkButton />
        </div>
      </ConstrainedBox>

      <ConstrainedBox classNames="px-6 pb-10 z-20">
        <div className="grid w-full grid-cols-2 border-t border-[var(--textColor20)] md:grid-cols-4">
          {socialLinks.slice(0, 4).map((link, index) => (
            <Link
              key={`social-link-${index}`}
              href={link.url}
              target="_blank"
              aria-label={link.name}
              className="group flex items-center justify-between gap-2 border-b border-[var(--textColor10)] py-4 pr-4 text-[var(--textColor)] transition-colors duration-300 hover:text-[var(--primaryColor)] md:border-b-0"
            >
              <span className="flex items-center gap-3">
                {typeof link.icon === "string" ? null : (
                  <FontAwesomeIcon icon={link.icon} className="text-base" />
                )}
                <span className="font-mono-label text-xs">{link.name}</span>
              </span>
              <span
                aria-hidden
                className="translate-x-0 text-lg transition-transform duration-300 group-hover:translate-x-1"
              >
                ↗
              </span>
            </Link>
          ))}
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default HomeSection1;
