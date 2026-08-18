"use client";

import { useEffect } from "react";

import { useSettings } from "./SettingsProvider";
import { getMediaUrl } from "../lib/media";


export default function FaviconUpdater() {
  const { settings } = useSettings();

  useEffect(() => {
    if (!settings?.favicon_url) {
      return;
    }

    const faviconUrl = getMediaUrl(
      settings.favicon_url
    );

    let favicon =
      document.querySelector(
        'link[rel="icon"]'
      );

    if (!favicon) {
      favicon =
        document.createElement(
          "link"
        );

      favicon.rel = "icon";

      document.head.appendChild(
        favicon
      );
    }

    /*
      Query parameter browser favicon
      cache ko invalidate karta hai.
    */
    favicon.href =
      `${faviconUrl}?v=${Date.now()}`;

    if (settings.website_name) {
      document.title =
        settings.website_name;
    }
  }, [
    settings?.favicon_url,
    settings?.website_name,
  ]);

  return null;
}