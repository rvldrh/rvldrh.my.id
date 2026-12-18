// Server-only: resolves which media files exist and derives the numbers shown on the site.
import { projects } from "@/content/projects";
import { gallery } from "@/content/gallery";
import { certificates, certificateFileCount } from "@/content/certificates";
import { experiences } from "@/content/experiences";
import { availableMedia, inPublic } from "./media";

export const getProjects = () =>
  projects.map((p) => ({ ...p, media: availableMedia(p.media) }));

export const getGallery = () => gallery.filter((g) => inPublic(g.src));

export const getCertificates = () => certificates.filter((c) => inPublic(c.image));

export const getStats = () => ({
  projects: projects.length,
  roles: experiences.length,
  certificates: certificates.length,
  certificateFiles: certificateFileCount,
  galleryImages: getGallery().filter((g) => g.type === "image").length,
  galleryVideos: getGallery().filter((g) => g.type === "video").length,
});
