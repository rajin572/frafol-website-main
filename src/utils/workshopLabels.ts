// Workshop `locationType` comes from the API as "online" / "offline".
export const workshopLocationLabel = (locationType?: string): string =>
  locationType === "online" ? "Online" : locationType === "offline" ? "Naživo" : locationType || "";
