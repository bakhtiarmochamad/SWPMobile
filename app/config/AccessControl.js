import { getProfile } from "./Storage";

export const hasFeature = (feature) => {
  const profile = getProfile();
  return profile?.features?.some(f => f.name === feature) ?? false;
};

