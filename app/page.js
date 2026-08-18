"use client";

import {
  useEffect,
  useState,
} from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Cottages from "../components/Cottages";
import Footer from "../components/Footer";
import Scheduler from "../components/Scheduler";
import WhatsAppButton from "../components/WhatsAppButton";
import FaviconUpdater from "../components/FaviconUpdater";

import {
  SettingsProvider,
} from "../components/SettingsProvider";

import { api } from "../lib/api";


const initialData = {
  settings: null,
  villas: [],
  images: [],
  locations: [],
};


export default function Home() {
  const [
    schedulerOpen,
    setSchedulerOpen,
  ] = useState(false);

  const [
    selectedProperty,
    setSelectedProperty,
  ] = useState(null);

  const [data, setData] =
    useState(initialData);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  useEffect(() => {
    let active = true;

    Promise.all([
      api.settings(),
      api.villas(),
      api.villaImages(),
      api.locations(),
    ])
      .then(
        ([
          settings,
          villas,
          images,
          locations,
        ]) => {
          if (!active) {
            return;
          }

          setData({
            settings,

            villas:
              Array.isArray(villas)
                ? villas
                : [],

            images:
              Array.isArray(images)
                ? images
                : [],

            locations:
              Array.isArray(locations)
                ? locations
                : [],
          });
        }
      )
      .catch((error) => {
        if (active) {
          setError(
            error.message ||
              "Website data load nahi ho saka."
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
    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach(
            (entry) => {
              if (
                entry.isIntersecting
              ) {
                entry.target.classList.add(
                  "visible"
                );
              }
            }
          );
        },
        {
          threshold: 0.1,
        }
      );

    document
      .querySelectorAll(".reveal")
      .forEach((element) => {
        observer.observe(element);
      });

    return () => {
      observer.disconnect();
    };
  }, [loading, data]);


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


  function openScheduler(
    property = null
  ) {
    setSelectedProperty(property);
    setSchedulerOpen(true);
  }


  const primaryLocation =
    data.locations.find(
      (location) =>
        location.is_active !== false
    ) ||
    data.locations[0] ||
    null;


  const activeProperties =
    data.villas.filter(
      (property) =>
        property.is_active !== false &&
        property.status !== "HIDDEN"
    );


  const featuredProperties =
    activeProperties.filter(
      (property) =>
        property.is_featured
    );


  const homepageProperties =
    (
      featuredProperties.length > 0
        ? featuredProperties
        : activeProperties
    ).slice(0, 6);


  return (
    <SettingsProvider
      settings={data.settings}
    >
      <FaviconUpdater />

      <Navbar
        onSchedule={() =>
          openScheduler()
        }
      />

      <main>
        {/* Hero + search */}
        <Hero
          location={
            primaryLocation
          }
          locations={
            data.locations
          }
          villas={
            data.villas
          }
          settings={
            data.settings
          }
        />

        {error && (
          <div className="api-alert">
            <strong>
              Backend connection issue:
            </strong>{" "}
            {error}
          </div>
        )}

        {/* Featured properties only */}
        <Cottages
          villas={
            homepageProperties
          }
          images={
            data.images
          }
          loading={
            loading
          }
          onSchedule={
            openScheduler
          }
        />
      </main>

      <Footer />

      <WhatsAppButton />

      <Scheduler
        isOpen={
          schedulerOpen
        }
        onClose={() =>
          setSchedulerOpen(false)
        }
        villas={
          data.villas
        }
        selectedVilla={
          selectedProperty
        }
      />
    </SettingsProvider>
  );
}