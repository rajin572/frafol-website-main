"use server";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { getTownList } from "@/utils/townList";

// One page of towns for the town dropdowns: the list is far too long to load at once.
export const searchTowns = async (searchTerm: string) => {
  try {
    const res = await fetchWithAuth(
      `/town?searchTerm=${encodeURIComponent(searchTerm)}&limit=30`,
      { cache: "no-store" },
    );
    const result = await res.json();
    return getTownList(result).map((town) => town?.name);
  } catch {
    return [];
  }
};
