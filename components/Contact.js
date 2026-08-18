"use client";

import {
  useState,
} from "react";

import Link from "next/link";

import { api } from "../lib/api";
import {
  useSettings,
} from "./SettingsProvider";


const initialForm = {
  name: "",
  phone: "",
  email: "",
  villa_id: "",
  subject: "Private property consultation",
  message: "",
};


export default function Contact({
  villas = [],
  location = null,
  settings: settingsProp = null,
  onSchedule,
}) {
  const context = useSettings();

  const settings =
    settingsProp ||
    context?.settings ||
    null;

  const [form, setForm] =
    useState(initialForm);

  const [submitState, setSubmitState] =
    useState({
      loading: false,
      message: "",
      error: "",
    });


  const phone =
    location?.contact_phone ||
    settings?.phone ||
    null;

  const email =
    location?.contact_email ||
    settings?.email ||
    null;

  const officeAddress =
    location?.address ||
    settings?.office_address ||
    null;


  function updateField(
    field,
    value
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }


  async function submit(event) {
    event.preventDefault();

    setSubmitState({
      loading: true,
      message: "",
      error: "",
    });

    try {
      await api.createEnquiry({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email:
          form.email.trim() ||
          null,
        villa_id:
          form.villa_id
            ? Number(
                form.villa_id
              )
            : null,
        subject:
          form.subject.trim() ||
          "Private property consultation",
        message:
          form.message.trim() ||
          null,
        source: "WEBSITE",
      });

      setForm(initialForm);

      setSubmitState({
        loading: false,
        message:
          "Thank you. Our property advisor will contact you shortly.",
        error: "",
      });
    } catch (error) {
      setSubmitState({
        loading: false,
        message: "",
        error:
          error.message ||
          "Enquiry submit nahi ho saki.",
      });
    }
  }


  function handleSchedule() {
    if (
      typeof onSchedule ===
      "function"
    ) {
      onSchedule();
      return;
    }

    window.location.href =
      "/properties";
  }


  return (
    <main
      className="contact-page"
      style={{
        minHeight: "100vh",
        background: "#f6f2e9",
      }}
    >
      <section
        style={{
          minHeight: "460px",
          padding: "160px 7vw 70px",
          display: "flex",
          alignItems: "flex-end",
          background:
            "linear-gradient(rgba(7,24,15,.4), rgba(7,24,15,.86)), url('https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1800&q=88') center/cover",
        }}
      >
        <div
          style={{
            maxWidth: "850px",
          }}
        >
          <div
            className="eyebrow mb-4"
            style={{
              color: "var(--gold)",
            }}
          >
            Contact Our Property Team
          </div>

          <h1
            className="section-title text-5xl md:text-7xl"
            style={{
              color: "var(--cream)",
              lineHeight: 1.04,
            }}
          >
            Your Property Journey
            <br />

            <em
              style={{
                color: "var(--gold-lt)",
              }}
            >
              Starts With a Conversation
            </em>
          </h1>

          <p
            className="font-body mt-6 leading-relaxed"
            style={{
              maxWidth: "650px",
              color: "rgba(225,235,228,.74)",
            }}
          >
            Ask about price, availability, property
            documents, construction details, location
            connectivity or private site visits.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 grid lg:grid-cols-[.8fr_1.2fr] gap-14 items-start">
          <div>
            <div
              className="eyebrow mb-4"
              style={{
                color: "var(--cedar)",
              }}
            >
              Contact Information
            </div>

            <h2
              className="section-title text-4xl md:text-5xl mb-6"
              style={{
                color: "var(--pine)",
              }}
            >
              Speak With a
              <br />

              <em
                style={{
                  color: "var(--cedar)",
                }}
              >
                Property Advisor
              </em>
            </h2>

            <p
              className="font-body text-sm leading-relaxed mb-8"
              style={{
                color: "#665e57",
              }}
            >
              Our team can help you compare properties,
              understand project locations and schedule a
              private visit.
            </p>

            <div className="grid gap-4">
              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="contact-info-card"
                  style={{
                    padding: "20px",
                    background: "white",
                    border:
                      "1px solid #ded8cc",
                  }}
                >
                  <small>Phone</small>
                  <strong>{phone}</strong>
                </a>
              )}

              {email && (
                <a
                  href={`mailto:${email}`}
                  className="contact-info-card"
                  style={{
                    padding: "20px",
                    background: "white",
                    border:
                      "1px solid #ded8cc",
                  }}
                >
                  <small>Email</small>
                  <strong>{email}</strong>
                </a>
              )}

              {officeAddress && (
                <div
                  className="contact-info-card"
                  style={{
                    padding: "20px",
                    background: "white",
                    border:
                      "1px solid #ded8cc",
                  }}
                >
                  <small>
                    Office / Project Address
                  </small>
                  <strong>
                    {officeAddress}
                  </strong>
                </div>
              )}

              {(settings?.working_days ||
                settings?.working_hours) && (
                <div
                  className="contact-info-card"
                  style={{
                    padding: "20px",
                    background: "white",
                    border:
                      "1px solid #ded8cc",
                  }}
                >
                  <small>Working Hours</small>
                  <strong>
                    {[
                      settings?.working_days,
                      settings?.working_hours,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </strong>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleSchedule}
              className="mt-6 w-full py-4 font-display text-xs tracking-[.15em] uppercase"
              style={{
                background: "var(--pine)",
                color: "var(--gold)",
                border: "none",
                cursor: "pointer",
              }}
            >
              Book a Guided Site Visit
            </button>

            <Link
              href="/properties"
              className="mt-3 w-full py-4 inline-flex justify-center font-display text-xs tracking-[.15em] uppercase"
              style={{
                border:
                  "1px solid var(--pine)",
                color: "var(--pine)",
              }}
            >
              Browse Properties
            </Link>
          </div>

          <form
            onSubmit={submit}
            className="p-7 md:p-10"
            style={{
              background: "white",
              border:
                "1px solid rgba(201,168,76,.28)",
              boxShadow:
                "0 24px 60px rgba(24,61,42,.08)",
            }}
          >
            <div className="mb-8">
              <div
                className="eyebrow mb-3"
                style={{
                  color: "var(--cedar)",
                }}
              >
                Send an Enquiry
              </div>

              <h2
                className="font-display text-3xl"
                style={{
                  color: "var(--pine)",
                }}
              >
                Request Private Consultation
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <Field label="Full Name *">
                <input
                  required
                  value={form.name}
                  onChange={(event) =>
                    updateField(
                      "name",
                      event.target.value
                    )
                  }
                  placeholder="Your full name"
                />
              </Field>

              <Field label="Phone *">
                <input
                  required
                  value={form.phone}
                  onChange={(event) =>
                    updateField(
                      "phone",
                      event.target.value
                    )
                  }
                  placeholder="+91 98765 43210"
                />
              </Field>

              <Field label="Email">
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    updateField(
                      "email",
                      event.target.value
                    )
                  }
                  placeholder="you@example.com"
                />
              </Field>

              <Field label="Interested Property">
                <select
                  value={form.villa_id}
                  onChange={(event) =>
                    updateField(
                      "villa_id",
                      event.target.value
                    )
                  }
                >
                  <option value="">
                    General enquiry
                  </option>

                  {villas
                    .filter(
                      (property) =>
                        property.is_active !==
                        false
                    )
                    .map((property) => (
                      <option
                        key={property.id}
                        value={property.id}
                      >
                        {property.title}
                      </option>
                    ))}
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Subject">
                  <input
                    value={form.subject}
                    onChange={(event) =>
                      updateField(
                        "subject",
                        event.target.value
                      )
                    }
                    placeholder="Private property consultation"
                  />
                </Field>
              </div>

              <div className="md:col-span-2">
                <Field label="Message">
                  <textarea
                    rows="6"
                    value={form.message}
                    onChange={(event) =>
                      updateField(
                        "message",
                        event.target.value
                      )
                    }
                    placeholder="Tell us what you would like to know..."
                  />
                </Field>
              </div>
            </div>

            {submitState.message && (
              <div className="form-success mt-5">
                {submitState.message}
              </div>
            )}

            {submitState.error && (
              <div className="form-error mt-5">
                {submitState.error}
              </div>
            )}

            <button
              type="submit"
              disabled={
                submitState.loading
              }
              className="mt-6 w-full py-4 font-display text-sm tracking-[.16em] uppercase"
              style={{
                background: "var(--gold)",
                color: "#0d1f0d",
                border: "none",
                cursor:
                  submitState.loading
                    ? "not-allowed"
                    : "pointer",
                opacity:
                  submitState.loading
                    ? 0.65
                    : 1,
              }}
            >
              {submitState.loading
                ? "Sending…"
                : "Request Private Consultation"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}


function Field({
  label,
  children,
}) {
  return (
    <label className="form-field">
      <span>{label}</span>
      {children}
    </label>
  );
}