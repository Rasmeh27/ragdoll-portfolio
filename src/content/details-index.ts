import { DETAILS } from "./details";
import type { DetailPage } from "./types";

export const ALL_DETAILS: DetailPage[] = DETAILS;

export const detailsIn = (section: DetailPage["section"]) => ALL_DETAILS.filter((d) => d.section === section);

export const findDetail = (section: DetailPage["section"], slug: string) =>
  ALL_DETAILS.find((d) => d.section === section && d.slug === slug);
