import ResponsiveBox from "@/components/core/ResponsiveBox";
import ConstrainedBox from "@/components/core/constrained-box";
import SectionTitle from "@/components/common/SectionTitle";
import SocialButton from "./ui/SocialButton";
import socialLinks from "@/data/socialLinks";

const HomeSection6 = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox
      classNames="bg-[var(--dialogColor)] border-t border-[var(--textColor10)] items-center"
      id={id}
    >
      <ConstrainedBox classNames="px-6 py-24">
        <SectionTitle index="05 — Contact">Get in touch</SectionTitle>

        <p className="mt-10 max-w-3xl font-display text-3xl/[1.15] font-semibold tracking-tight md:text-5xl/[1.1]">
          Have a project in mind? Let&apos;s make it{" "}
          <span className="text-[var(--primaryColor)]">happen</span>.
        </p>

        <div className="mt-14 w-full border-t border-[var(--textColor20)]">
          {socialLinks.map((link, index) => (
            <SocialButton
              key={`social-link-${index}`}
              text={link.text}
              name={link.name}
              icon={link.icon}
              url={link.url}
            />
          ))}
        </div>

        <p className="mt-12 font-mono-label text-xs text-[var(--textColorLight)]">
          © {new Date().getFullYear()} Rivaldo Rizky Habibie
        </p>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default HomeSection6;
