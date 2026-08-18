"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";


const PROPERTY_TYPE_LABELS = {
  VILLA: "Villa",
  APARTMENT: "Apartment",
  APARTMENT_BUILDING: "Apartment Building",
  BUILDER_FLOOR: "Builder Floor",
  FARMHOUSE: "Farmhouse",
  RESIDENTIAL_PLOT: "Residential Plot",
  COMMERCIAL_SHOP: "Commercial Shop",
  OFFICE: "Office",
  WAREHOUSE: "Warehouse",
  HOTEL_RESORT: "Hotel / Resort",
};


function humanize(value) {
  if (!value) {
    return "";
  }

  return PROPERTY_TYPE_LABELS[value] ||
    String(value)
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      );
}


export default function PropertySearch({
  locations = [],
  villas = [],
}) {
  const router = useRouter();

  const [stateName, setStateName] =
    useState("");

  const [locationId, setLocationId] =
    useState("");

  const [propertyType, setPropertyType] =
    useState("");


  const activeLocations = useMemo(() => {
    return locations.filter(
      (location) =>
        location.is_active !== false
    );
  }, [locations]);


  const states = useMemo(() => {
    return [
      ...new Set(
        activeLocations
          .map((location) =>
            location.state?.trim()
          )
          .filter(Boolean)
      ),
    ].sort((a, b) =>
      a.localeCompare(b)
    );
  }, [activeLocations]);


  const filteredLocations = useMemo(() => {
    if (!stateName) {
      return activeLocations;
    }

    return activeLocations.filter(
      (location) =>
        location.state === stateName
    );
  }, [
    activeLocations,
    stateName,
  ]);


  const propertyTypes = useMemo(() => {
    const types = villas
      .filter(
        (villa) =>
          villa.is_active !== false
      )
      .map(
        (villa) =>
          villa.property_type
      )
      .filter(Boolean);

    /*
      Database me abhi kisi type ki property
      na ho, tab bhi complete options show honge.
    */
    const defaultTypes = [
      "VILLA",
      "APARTMENT",
      "APARTMENT_BUILDING",
      "BUILDER_FLOOR",
      "FARMHOUSE",
      "RESIDENTIAL_PLOT",
      "COMMERCIAL_SHOP",
      "OFFICE",
      "WAREHOUSE",
      "HOTEL_RESORT",
    ];

    return [
      ...new Set([
        ...types,
        ...defaultTypes,
      ]),
    ];
  }, [villas]);


  function handleStateChange(event) {
    setStateName(
      event.target.value
    );

    // State change hone par old location reset.
    setLocationId("");
  }


  function handleSearch(event) {
    event.preventDefault();

    const params =
      new URLSearchParams();

    if (stateName) {
      params.set(
        "state",
        stateName
      );
    }

    if (locationId) {
      params.set(
        "location_id",
        locationId
      );
    }

    if (propertyType) {
      params.set(
        "property_type",
        propertyType
      );
    }

    const queryString =
      params.toString();

    router.push(
      queryString
        ? `/properties?${queryString}`
        : "/properties"
    );
  }


  return (
    <form
      onSubmit={handleSearch}
      className="property-search"
    >
      <div className="property-search-field">
        <label htmlFor="search-state">
          State
        </label>

        <select
          id="search-state"
          value={stateName}
          onChange={
            handleStateChange
          }
        >
          <option value="">
            All States
          </option>

          {states.map((state) => (
            <option
              key={state}
              value={state}
            >
              {state}
            </option>
          ))}
        </select>
      </div>

      <div className="property-search-field">
        <label htmlFor="search-location">
          Location
        </label>

        <select
          id="search-location"
          value={locationId}
          onChange={(event) =>
            setLocationId(
              event.target.value
            )
          }
        >
          <option value="">
            All Locations
          </option>

          {filteredLocations.map(
            (location) => (
              <option
                key={location.id}
                value={location.id}
              >
                {location.project_name}
                {location.city
                  ? `, ${location.city}`
                  : ""}
              </option>
            )
          )}
        </select>
      </div>

      <div className="property-search-field">
        <label htmlFor="search-type">
          Property Type
        </label>

        <select
          id="search-type"
          value={propertyType}
          onChange={(event) =>
            setPropertyType(
              event.target.value
            )
          }
        >
          <option value="">
            All Property Types
          </option>

          {propertyTypes.map(
            (type) => (
              <option
                key={type}
                value={type}
              >
                {humanize(type)}
              </option>
            )
          )}
        </select>
      </div>

      <button
        type="submit"
        className="property-search-button"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle
            cx="11"
            cy="11"
            r="7"
          />

          <path d="m20 20-3.5-3.5" />
        </svg>

        Search Properties
      </button>
    </form>
  );
}