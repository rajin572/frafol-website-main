/* eslint-disable @typescript-eslint/no-explicit-any */
import { ITown } from "@/app/(Auth)/sign-up/professional/legal-invoice/page";

// A professional who travels everywhere has `travelTowns: ["all"]` instead of one entry per town
// (the list has thousands of towns). When filtering by town the backend also matches this value.
export const ALL_TOWNS = "all";
export const ALL_TOWNS_LABEL = "Všetky mestá";

// `GET /town` answers `{ data: { meta, data: Town[] } }`; an older shape was `{ data: Town[] }`.
export const getTownList = (response: any): ITown[] => {
  const payload = response?.data;
  if (Array.isArray(payload)) return payload;
  return Array.isArray(payload?.data) ? payload.data : [];
};

// Text for a list of travel towns ("all" becomes "Všetky mestá").
export const formatTravelTowns = (towns?: string[]): string =>
  (towns ?? []).map((town) => (town === ALL_TOWNS ? ALL_TOWNS_LABEL : town)).join(", ");
