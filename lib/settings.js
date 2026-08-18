import { api } from "./api";

export async function getWebsiteSettings() {
  return api("/settings/");
}