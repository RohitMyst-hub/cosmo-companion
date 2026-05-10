import { astrologers } from "@/data/astrologers";
import { featuredAstrologers } from "@/data/featuredAstrologers";

export type Astrologer = {
  id?: number;
  name: string;
  skill: string;
  vibe: string;
  rating: string;
  reviews: string;
  price: string;
  online: boolean;
  image: string;
  color: string;
};

export function createAstrologerSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function getAllAstrologers() {
  const bySlug = new Map<string, Astrologer>();

  [...featuredAstrologers, ...astrologers].forEach(
    (astrologer) => {
      bySlug.set(
        createAstrologerSlug(astrologer.name),
        astrologer
      );
    }
  );

  return Array.from(bySlug.values());
}

export function getAstrologerBySlug(slug: string) {
  return getAllAstrologers().find(
    (astrologer) =>
      createAstrologerSlug(astrologer.name) === slug
  );
}

export function getAstrologerCategory(skill: string) {
  if (/career|money|future|manifestation/i.test(skill)) {
    return "Career";
  }

  if (/healing|energy|breakup/i.test(skill)) {
    return "Healing";
  }

  if (/soulmate|twin flame/i.test(skill)) {
    return "Soulmate";
  }

  return "Love";
}
