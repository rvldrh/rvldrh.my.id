import ButtonLink from "@/components/ui/ButtonLink";
import { ArrowLeft } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[80vh] max-w-site flex-col items-start justify-center gap-6 px-6 pt-24">
      <p className="label">Error 404</p>
      <h1 className="max-w-2xl text-5xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-7xl">
        This page <span className="text-accent-text">doesn&apos;t exist.</span>
      </h1>
      <p className="max-w-md text-muted">The link may be old or mistyped. Everything else is one click away.</p>
      <div className="flex flex-wrap gap-2.5">
        <ButtonLink href="/">
          <ArrowLeft /> Back home
        </ButtonLink>
        <ButtonLink href="/projects" variant="secondary">
          See projects
        </ButtonLink>
      </div>
    </div>
  );
}
