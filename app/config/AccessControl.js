import { getProfile } from "./Storage";

export const hasFeature = (feature) => {
  const profile = getProfile();
  return profile?.features?.some(f => f.name === feature) ?? false;
};

export const hasRole = (role) => {
  const profile = getProfile();
  return profile?.roles?.some(r => r.name === role) ?? false;
};

export const getCompanyId = () => {
  const profile = getProfile();
  return profile?.company?.id ?? null;
};