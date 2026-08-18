"use client";

import Link from "next/link";

import { useSettings } from "./SettingsProvider";
import { getMediaUrl } from "../lib/media";


export default function SiteLogo({
  light = true,
}) {
  const { settings } = useSettings();

  const websiteName =
    settings?.website_name ||
    "Himachal Cottages";

  const tagline =
    settings?.tagline ||
    "Premium Mountain Living";

  const logoUrl = settings?.logo_url
    ? getMediaUrl(settings.logo_url)
    : null;

  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      style={{
        textDecoration: "none",
      }}
    >
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={`${websiteName} logo`}
          onError={(event) => {
            event.currentTarget.style.display =
              "none";

            const fallback =
              event.currentTarget
                .nextElementSibling;

            if (fallback) {
              fallback.style.display =
                "grid";
            }
          }}
          style={{
            width: "58px",
            height: "58px",
            objectFit: "contain",
            display: "block",
          }}
        />
      ) : null}

      <div
        style={{
          display: logoUrl
            ? "none"
            : "grid",

          width: "52px",
          height: "52px",
          placeItems: "center",
          borderRadius: "50%",
          border:
            "1px solid var(--gold)",
          color: "var(--gold)",
          fontWeight: 800,
        }}
      >
        HC
      </div>

      <div>
        <div
          className="font-display"
          style={{
            color: light
              ? "var(--cream)"
              : "#153a2b",

            fontSize: "1rem",
            letterSpacing: "0.08em",
          }}
        >
          {websiteName}
        </div>

        <div
          className="font-body"
          style={{
            color: light
              ? "rgba(201,216,216,0.6)"
              : "#66736b",

            fontSize: "0.65rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          {tagline}
        </div>
      </div>
    </Link>
  );
}