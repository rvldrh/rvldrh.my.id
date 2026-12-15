"use client";

import { useMemo, useState } from "react";
import ConstrainedBox from "@/components/core/constrained-box";
import ResponsiveBox from "@/components/core/ResponsiveBox";
import SectionTitle from "@/components/common/SectionTitle";
import ProjectMedia from "@/components/home/ui/ProjectMedia";
import { galleryItems, type GalleryCategory } from "@/data/galery";

const filters: ("All" | GalleryCategory)[] = [
  "All",
  "Client work",
  "Campus",
  "School",
  "Design",
];

const GallerySection = ({ id }: { id: string }) => {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const items = useMemo(
    () =>
      active === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === active),
    [active]
  );

  return (
    <section id={id} className="w-full">
      <ResponsiveBox classNames="bg-[var(--bgColor)] min-h-screen items-center">
        <ConstrainedBox classNames="px-6 py-24">
          <SectionTitle
            index="Screens & recordings"
            caption="Screens and recordings from client apps, campus projects and school work."
          >
            Gallery
          </SectionTitle>

          <div
            role="tablist"
            aria-label="Filter gallery"
            className="mt-10 flex flex-wrap gap-2"
          >
            {filters.map((filter) => {
              const selected = filter === active;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(filter)}
                  className={`min-h-[40px] rounded-full border px-4 font-mono-label text-[0.7rem] transition-colors duration-200 ${
                    selected
                      ? "border-[var(--primaryColor)] bg-[var(--primaryColor)] text-[var(--bgColor)]"
                      : "border-[var(--textColor20)] text-[var(--textColor80)] hover:border-[var(--primaryColor50)] hover:text-[var(--textColor)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <figure
                key={item.src}
                className="group flex flex-col overflow-hidden rounded-[var(--borderRadius)] border border-[var(--textColor10)] bg-[var(--dialogColor)] transition-colors duration-300 hover:border-[var(--primaryColor50)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bgColor)]">
                  <ProjectMedia
                    media={{ type: item.type, src: item.src, alt: item.alt }}
                    title={item.title}
                    icon="/skills/nextjs.png"
                  />
                  {item.type === "video" ? (
                    <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-[var(--bgColor80)] px-2 py-1 font-mono-label text-[0.6rem] text-[var(--textColor80)] backdrop-blur-sm">
                      Video
                    </span>
                  ) : null}
                </div>

                <figcaption className="flex flex-1 flex-col gap-2 p-5">
                  <div className="flex items-center justify-between gap-3 font-mono-label text-[0.6rem] text-[var(--textColorLight)]">
                    <span className="text-[var(--primaryColor)]">
                      {item.category}
                    </span>
                    {item.year ? <span>{item.year}</span> : null}
                  </div>
                  <h3 className="font-display text-lg/6 font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm/6 text-[var(--textColorLight)]">
                    {item.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </ConstrainedBox>
      </ResponsiveBox>
    </section>
  );
};

export default GallerySection;
