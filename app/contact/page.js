"use client";

import {
  useEffect,
  useState,
} from "react";

import Navbar from "../../components/Navbar";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";
import Scheduler from "../../components/Scheduler";
import WhatsAppButton from "../../components/WhatsAppButton";
import FaviconUpdater from "../../components/FaviconUpdater";

import {
  SettingsProvider,
} from "../../components/SettingsProvider";

import { api } from "../../lib/api";


export default function ContactPage() {
  const [settings, setSettings] =
    useState(null);

  const [properties, setProperties] =
    useState([]);

  const [locations, setLocations] =
    useState([]);

  const [
    schedulerOpen,
    setSchedulerOpen,
  ] = useState(false);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  useEffect(() => {
    let active = true;

    Promise.all([
      api.settings(),
      api.villas(),
      api.locations(),
    ])
      .then(
        ([
          settingsResponse,
          propertiesResponse,
          locationsResponse,
        ]) => {
          if (!active) {
            return;
          }

          setSettings(
            settingsResponse
          );

          setProperties(
            Array.isArray(
              propertiesResponse
            )
              ? propertiesResponse
              : []
          );

          setLocations(
            Array.isArray(
              locationsResponse
            )
              ? locationsResponse
              : []
          );
        }
      )
      .catch((error) => {
        if (active) {
          setError(
            error.message ||
              "Contact page data load nahi ho saka."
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


  useEffect(() => {
    document.body.style.overflow =
      schedulerOpen
        ? "hidden"
        : "";

    return () => {
      document.body.style.overflow =
        "";
    };
  }, [schedulerOpen]);


  const activeProperties =
    properties.filter(
      (property) =>
        property.is_active !== false &&
        property.status !== "HIDDEN"
    );


  const primaryLocation =
    locations.find(
      (location) =>
        location.is_active !== false
    ) ||
    locations[0] ||
    null;


  return (
    <SettingsProvider
      settings={settings}
    >
      <FaviconUpdater />

      <Navbar
        onSchedule={() =>
          setSchedulerOpen(true)
        }
      />

      {error && (
        <div className="api-alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="page-loading">
          Loading contact page…
        </div>
      ) : (
        <Contact
          villas={activeProperties}
          location={primaryLocation}
          settings={settings}
          onSchedule={() =>
            setSchedulerOpen(true)
          }
        />
      )}

      <Footer />
      <WhatsAppButton />

      <Scheduler
        isOpen={schedulerOpen}
        onClose={() =>
          setSchedulerOpen(false)
        }
        villas={activeProperties}
        selectedVilla={null}
      />
    </SettingsProvider>
  );
}