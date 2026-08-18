"use client";

import {
  useSettings,
} from "./SettingsProvider";

import {
  getMediaUrl,
} from "../lib/media";


export default function Footer() {
  const year =
    new Date().getFullYear();

  const {
    settings,
  } = useSettings();

  const websiteName =
    settings?.website_name ||
    "Himachal Cottages";

  const tagline =
    settings?.tagline ||
    "Premium Mountain Living";

  const footerText =
    settings?.footer_text ||
    "Premium mountain homes crafted for peaceful living among forests, valleys and Himalayan landscapes.";

  const copyrightText =
    settings?.copyright_text ||
    `© ${year} ${websiteName}. All rights reserved.`;

  const cols = [
    {
      title: "Quick Links",

      links: [
        {
          label: "About the Project",
          href: "#about",
        },
        {
          label: "Villa Collection",
          href: "#cottages",
        },
        {
          label: "Floor Plans",
          href: "#floorplan",
        },
        {
          label: "Amenities",
          href: "#amenities",
        },
        {
          label: "Locations",
          href: "#location",
        },
        {
          label: "Gallery",
          href: "#gallery",
        },
      ],
    },
    {
      title: "Contact",

      links: [
        {
          label:
            settings?.phone ||
            "Contact sales team",

          href: settings?.phone
            ? `tel:${settings.phone}`
            : "#contact",
        },
        {
          label:
            settings?.email ||
            "Send an enquiry",

          href: settings?.email
            ? `mailto:${settings.email}`
            : "#contact",
        },
        {
          label:
            settings?.working_days ||
            "Monday to Saturday",

          href: "#contact",
        },
        {
          label:
            settings?.working_hours ||
            "10:00 AM to 6:00 PM",

          href: "#contact",
        },
      ],
    },
    {
      title: "Legal",

      links: [
        {
          label: "Privacy Policy",
          href: "#",
        },
        {
          label:
            "Terms & Conditions",

          href: "#",
        },
        {
          label: "Disclaimer",
          href: "#",
        },
        {
          label:
            "Download Brochure",

          href:
            settings?.brochure_url
              ? getMediaUrl(
                  settings.brochure_url
                )
              : "#",
        },
      ],
    },
  ];


  return (
    <footer
      style={{
        background: "#080f08",

        borderTop:
          "1px solid rgba(201,168,76,0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
          <div className="md:col-span-1">
            <div className="mb-5">
              <div
                className="font-display text-lg tracking-widest"
                style={{
                  color:
                    "var(--gold)",
                }}
              >
                {websiteName}
              </div>

              <div
                className="font-body text-xs tracking-[0.3em] mt-1"
                style={{
                  color:
                    "rgba(201,216,216,0.45)",
                }}
              >
                {tagline}
              </div>
            </div>

            <p
              className="font-body text-xs leading-relaxed mb-6"
              style={{
                color:
                  "rgba(201,216,216,0.5)",
              }}
            >
              {footerText}
            </p>

            <div
              className="flex flex-col gap-2 text-xs"
              style={{
                color:
                  "rgba(201,216,216,0.5)",
              }}
            >
              {settings?.office_address && (
                <div>
                  <span
                    style={{
                      color:
                        "var(--gold)",

                      marginRight: 8,
                    }}
                  >
                    Office
                  </span>

                  {
                    settings.office_address
                  }
                </div>
              )}

              {settings?.whatsapp && (
                <div>
                  <span
                    style={{
                      color:
                        "var(--gold)",

                      marginRight: 8,
                    }}
                  >
                    WhatsApp
                  </span>

                  {settings.whatsapp}
                </div>
              )}
            </div>
          </div>

          {cols.map((column) => (
            <div key={column.title}>
              <div
                className="eyebrow mb-5 text-[0.6rem]"
                style={{
                  color:
                    "var(--gold)",
                }}
              >
                {column.title}
              </div>

              <ul className="flex flex-col gap-3 list-none">
                {column.links.map(
                  (link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={
                          link.href.startsWith(
                            "http"
                          )
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          link.href.startsWith(
                            "http"
                          )
                            ? "noreferrer"
                            : undefined
                        }
                        className="font-body text-xs transition-colors duration-200"
                        style={{
                          color:
                            "rgba(201,216,216,0.5)",

                          textDecoration:
                            "none",
                        }}
                      >
                        {link.label}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex gap-5 flex-wrap mb-8">
          {settings?.instagram_url && (
            <a
              href={
                settings.instagram_url
              }
              target="_blank"
              rel="noreferrer"
              style={{
                color:
                  "var(--gold)",
              }}
            >
              Instagram
            </a>
          )}

          {settings?.facebook_url && (
            <a
              href={
                settings.facebook_url
              }
              target="_blank"
              rel="noreferrer"
              style={{
                color:
                  "var(--gold)",
              }}
            >
              Facebook
            </a>
          )}

          {settings?.youtube_url && (
            <a
              href={
                settings.youtube_url
              }
              target="_blank"
              rel="noreferrer"
              style={{
                color:
                  "var(--gold)",
              }}
            >
              YouTube
            </a>
          )}

          {settings?.linkedin_url && (
            <a
              href={
                settings.linkedin_url
              }
              target="_blank"
              rel="noreferrer"
              style={{
                color:
                  "var(--gold)",
              }}
            >
              LinkedIn
            </a>
          )}
        </div>

        <div
          style={{
            height: 1,

            background:
              "linear-gradient(to right, transparent, rgba(201,168,76,0.35), transparent)",

            marginBottom: 28,
          }}
        />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p
            className="font-body text-xs"
            style={{
              color:
                "rgba(201,216,216,0.35)",
            }}
          >
            {copyrightText}
          </p>

          <p
            className="font-body text-xs text-center"
            style={{
              color:
                "rgba(201,216,216,0.25)",
            }}
          >
            Prices are indicative and
            subject to change. Images are
            for illustration purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}