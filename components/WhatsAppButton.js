"use client";

import { useSettings } from "./SettingsProvider";


export default function WhatsAppButton() {
  const { settings } = useSettings();

  if (!settings?.whatsapp) {
    return null;
  }

  const phoneNumber = settings.whatsapp.replace(
    /\D/g,
    ""
  );

  const message = encodeURIComponent(
    "Hello, I am interested in your Himachal cottages and villas."
  );

  const whatsappUrl =
    `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="whatsapp-floating-button"
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19.11 17.34c-.29-.15-1.73-.85-2-.95-.27-.1-.47-.15-.67.15-.2.29-.77.95-.94 1.14-.17.2-.35.22-.64.07-.29-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.03-.17-.29-.02-.45.13-.59.13-.13.29-.35.44-.52.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.29-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.73-.71 1.98-1.39.24-.68.24-1.26.17-1.39-.07-.12-.27-.2-.57-.34Z" />
        <path d="M16.02 3.2A12.77 12.77 0 0 0 5.08 22.55L3.2 28.8l6.42-1.84a12.82 12.82 0 1 0 6.4-23.76Zm0 23.17c-2.1 0-4.16-.57-5.95-1.65l-.43-.26-3.81 1.09 1.11-3.71-.28-.45A10.37 10.37 0 1 1 16.02 26.37Z" />
      </svg>

      <span>WhatsApp</span>
    </a>
  );
}