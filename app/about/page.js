"use client";

import {
  useEffect,
  useState,
} from "react";

import Navbar from "../../components/Navbar";
import About from "../../components/About";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";
import FaviconUpdater from "../../components/FaviconUpdater";

import {
  SettingsProvider,
} from "../../components/SettingsProvider";

import { api } from "../../lib/api";


export default function AboutPage() {
  const [settings, setSettings] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  useEffect(() => {
    let active = true;

    api.settings()
      .then((response) => {
        if (active) {
          setSettings(response);
        }
      })
      .catch((error) => {
        if (active) {
          setError(
            error.message ||
              "Website settings load nahi ho saki."
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);


  return (
    <SettingsProvider
      settings={settings}
    >
      <FaviconUpdater />

      <Navbar />

      {error && (
        <div className="api-alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="page-loading">
          Loading about page…
        </div>
      ) : (
        <About />
      )}

      <Footer />
      <WhatsAppButton />
    </SettingsProvider>
  );
}