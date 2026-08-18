"use client";

import Link from "next/link";
import {
  useEffect,
  useState,
} from "react";

import SiteLogo from "./SiteLogo";
import {
  useSettings,
} from "./SettingsProvider";


export default function Navbar({
  onSchedule,
}) {
  const [scrolled, setScrolled] =
    useState(false);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const { settings } =
    useSettings();


  useEffect(() => {
    function handleScroll() {
      setScrolled(
        window.scrollY > 60
      );
    }

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);


const links = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Properties",
    href: "/properties",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },

  {
    label: "Contact",
    href: "/contact",
  },
];

  const bookingText =
    settings?.booking_button_text ||
    "Book Site Visit";


  function handleSchedule() {
    setMenuOpen(false);

    if (
      typeof onSchedule ===
      "function"
    ) {
      onSchedule();
      return;
    }

    window.location.href =
      "/#contact";
  }


  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-500
        px-6 md:px-12 lg:px-16 py-5
        flex items-center justify-between
        ${scrolled ? "nav-scrolled" : ""}
      `}
    >
      <SiteLogo light />

      {/* Desktop navigation */}
      <ul className="hidden lg:flex gap-9 items-center list-none">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="
                font-body
                text-[0.72rem]
                tracking-[0.2em]
                uppercase
                transition-colors
                duration-300
              "
              style={{
                color:
                  "rgba(201,216,216,0.85)",
              }}
              onMouseEnter={(
                event
              ) => {
                event.currentTarget.style.color =
                  "var(--gold)";
              }}
              onMouseLeave={(
                event
              ) => {
                event.currentTarget.style.color =
                  "rgba(201,216,216,0.85)";
              }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop site visit button */}
      <button
        type="button"
        onClick={
          handleSchedule
        }
        className="
          hidden lg:block
          font-display
          text-[0.7rem]
          tracking-[0.18em]
          uppercase
          px-7 py-3
          border
          transition-all
          duration-300
          hover:scale-[1.03]
        "
        style={{
          borderColor:
            "var(--gold)",

          color:
            "var(--gold)",

          background:
            "transparent",
        }}
        onMouseEnter={(
          event
        ) => {
          event.currentTarget.style.background =
            "var(--gold)";

          event.currentTarget.style.color =
            "#0d1f0d";
        }}
        onMouseLeave={(
          event
        ) => {
          event.currentTarget.style.background =
            "transparent";

          event.currentTarget.style.color =
            "var(--gold)";
        }}
      >
        {bookingText}
      </button>

      {/* Mobile button */}
      <button
        type="button"
        className="
          lg:hidden
          flex flex-col
          gap-1.5
          cursor-pointer
        "
        onClick={() =>
          setMenuOpen(
            (current) =>
              !current
          )
        }
        aria-label="Toggle navigation"
        aria-expanded={
          menuOpen
        }
      >
        {[0, 1, 2].map(
          (index) => (
            <span
              key={index}
              className="
                block h-px w-6
                transition-all
                duration-300
              "
              style={{
                background:
                  "var(--gold)",

                opacity:
                  menuOpen &&
                  index === 1
                    ? 0
                    : 1,

                transform:
                  menuOpen
                    ? index === 0
                      ? "rotate(45deg) translateY(8px)"
                      : index === 2
                        ? "rotate(-45deg) translateY(-8px)"
                        : "none"
                    : "none",
              }}
            />
          )
        )}
      </button>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          className="
            absolute
            top-full left-0 right-0
            border-t
            py-7 px-7
            flex flex-col
            gap-5
          "
          style={{
            background:
              "rgba(13,31,13,0.98)",

            borderColor:
              "rgba(201,168,76,0.15)",
          }}
        >
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() =>
                setMenuOpen(false)
              }
              className="
                font-body
                text-sm
                tracking-widest
                uppercase
              "
              style={{
                color:
                  "rgba(201,216,216,0.85)",
              }}
            >
              {link.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={
              handleSchedule
            }
            className="
              font-display
              text-sm
              tracking-widest
              uppercase
              px-6 py-3
              border
              mt-2
              text-left
            "
            style={{
              borderColor:
                "var(--gold)",

              color:
                "var(--gold)",

              background:
                "transparent",
            }}
          >
            {bookingText}
          </button>
        </div>
      )}
    </nav>
  );
}