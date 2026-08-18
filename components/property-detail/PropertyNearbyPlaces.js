"use client";

import { useMemo } from "react";


const CATEGORY_CONFIG = {
  AIRPORT: {
    label: "Airport",
    icon: "✈️",
    group: "CONNECTIVITY",
  },

  RAILWAY: {
    label: "Railway Station",
    icon: "🚆",
    group: "CONNECTIVITY",
  },

  BUS_STAND: {
    label: "Bus Stand",
    icon: "🚌",
    group: "CONNECTIVITY",
  },

  TAXI_STAND: {
    label: "Taxi Stand",
    icon: "🚕",
    group: "CONNECTIVITY",
  },

  HIGHWAY: {
    label: "Highway",
    icon: "🛣️",
    group: "CONNECTIVITY",
  },

  HELIPAD: {
    label: "Helipad",
    icon: "🚁",
    group: "CONNECTIVITY",
  },

  HOSPITAL: {
    label: "Hospital",
    icon: "🏥",
    group: "DAILY_ESSENTIALS",
  },

  MARKET: {
    label: "Market",
    icon: "🛒",
    group: "DAILY_ESSENTIALS",
  },

  PETROL_PUMP: {
    label: "Petrol Pump",
    icon: "⛽",
    group: "DAILY_ESSENTIALS",
  },

  ATM: {
    label: "ATM",
    icon: "🏧",
    group: "DAILY_ESSENTIALS",
  },

  POLICE_STATION: {
    label: "Police Station",
    icon: "🚓",
    group: "DAILY_ESSENTIALS",
  },

  RESTAURANT: {
    label: "Restaurant",
    icon: "🍽️",
    group: "LIFESTYLE",
  },

  CAFE: {
    label: "Cafe",
    icon: "☕",
    group: "LIFESTYLE",
  },

  TOURIST_PLACE: {
    label: "Tourist Place",
    icon: "🏞️",
    group: "LIFESTYLE",
  },

  TEMPLE: {
    label: "Temple",
    icon: "🛕",
    group: "LIFESTYLE",
  },

  SCHOOL: {
    label: "School",
    icon: "🏫",
    group: "EDUCATION",
  },

  COLLEGE: {
    label: "College",
    icon: "🎓",
    group: "EDUCATION",
  },

  OTHER: {
    label: "Nearby Place",
    icon: "📍",
    group: "OTHER",
  },
};


const GROUP_CONFIG = {
  CONNECTIVITY: {
    title: "Connectivity",
    description:
      "Major transport links and regional access points near this property.",
  },

  DAILY_ESSENTIALS: {
    title: "Daily Essentials",
    description:
      "Healthcare, shopping and emergency services available nearby.",
  },

  LIFESTYLE: {
    title: "Lifestyle & Leisure",
    description:
      "Dining, tourism and local experiences around the property.",
  },

  EDUCATION: {
    title: "Education",
    description:
      "Schools, colleges and educational institutions in the surrounding area.",
  },

  OTHER: {
    title: "Other Nearby Places",
    description:
      "Additional places that may be useful during your stay or visit.",
  },
};


const GROUP_ORDER = [
  "CONNECTIVITY",
  "DAILY_ESSENTIALS",
  "LIFESTYLE",
  "EDUCATION",
  "OTHER",
];


function getCategoryConfig(category) {
  const normalizedCategory =
    String(category || "OTHER").toUpperCase();

  return (
    CATEGORY_CONFIG[normalizedCategory] ||
    {
      label: normalizedCategory
        .replaceAll("_", " ")
        .toLowerCase()
        .replace(/\b\w/g, (letter) =>
          letter.toUpperCase()
        ),

      icon: "📍",
      group: "OTHER",
    }
  );
}


function getMapUrl(place) {
  if (place.google_map_url) {
    return place.google_map_url;
  }

  if (place.name) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      place.name
    )}`;
  }

  return null;
}


export default function PropertyNearbyPlaces({
  places = [],
}) {
  const groupedPlaces = useMemo(() => {
    const groups = {};

    GROUP_ORDER.forEach((groupKey) => {
      groups[groupKey] = [];
    });

    places
      .filter(
        (place) =>
          place &&
          place.is_active !== false
      )
      .forEach((place) => {
        const categoryConfig =
          getCategoryConfig(
            place.category
          );

        const groupKey =
          categoryConfig.group ||
          "OTHER";

        if (!groups[groupKey]) {
          groups[groupKey] = [];
        }

        groups[groupKey].push({
          ...place,
          categoryConfig,
        });
      });

    Object.keys(groups).forEach(
      (groupKey) => {
        groups[groupKey].sort(
          (first, second) => {
            const firstOrder =
              first.sort_order || 0;

            const secondOrder =
              second.sort_order || 0;

            if (
              firstOrder !==
              secondOrder
            ) {
              return (
                firstOrder -
                secondOrder
              );
            }

            return String(
              first.name || ""
            ).localeCompare(
              String(
                second.name || ""
              )
            );
          }
        );
      }
    );

    return groups;
  }, [places]);


  const visibleGroups =
    GROUP_ORDER.filter(
      (groupKey) =>
        groupedPlaces[groupKey]
          ?.length > 0
    );


  if (!visibleGroups.length) {
    return null;
  }


  return (
    <section
      id="nearby"
      className="property-travel-section"
    >
      <div className="property-travel-container">
        <div className="property-travel-heading">
          <div>
            <span className="property-travel-eyebrow">
              Travel & Essentials
            </span>

            <h2>
              Everything You Need
              <br />
              Within Easy Reach
            </h2>
          </div>

          <p>
            Explore villa-specific
            distances, travel times and
            important places around this
            property before planning your
            visit or stay.
          </p>
        </div>


        <div className="property-travel-groups">
          {visibleGroups.map(
            (groupKey) => {
              const group =
                GROUP_CONFIG[
                  groupKey
                ];

              const groupPlaces =
                groupedPlaces[
                  groupKey
                ];

              return (
                <div
                  key={groupKey}
                  className="property-travel-group"
                >
                  <div className="property-travel-group-head">
                    <div>
                      <span>
                        {
                          groupPlaces.length
                        }{" "}
                        {groupPlaces.length ===
                        1
                          ? "place"
                          : "places"}
                      </span>

                      <h3>
                        {
                          group.title
                        }
                      </h3>

                      <p>
                        {
                          group.description
                        }
                      </p>
                    </div>
                  </div>


                  <div className="property-travel-grid">
                    {groupPlaces.map(
                      (place) => {
                        const mapUrl =
                          getMapUrl(
                            place
                          );

                        const icon =
                          place.icon ||
                          place
                            .categoryConfig
                            .icon;

                        return (
                          <article
                            key={
                              place.id
                            }
                            className="property-travel-card"
                          >
                            <div className="property-travel-card-top">
                              <div className="property-travel-icon">
                                {
                                  icon
                                }
                              </div>

                              <span className="property-travel-category">
                                {
                                  place
                                    .categoryConfig
                                    .label
                                }
                              </span>
                            </div>


                            <div className="property-travel-card-body">
                              <h4>
                                {
                                  place.name
                                }
                              </h4>

                              {place.description && (
                                <p>
                                  {
                                    place.description
                                  }
                                </p>
                              )}
                            </div>


                            <div className="property-travel-meta">
                              {place.distance_km !=
                                null && (
                                <div>
                                  <small>
                                    Distance
                                  </small>

                                  <strong>
                                    {
                                      place.distance_km
                                    }{" "}
                                    km
                                  </strong>
                                </div>
                              )}

                              {place.travel_time && (
                                <div>
                                  <small>
                                    Travel
                                    time
                                  </small>

                                  <strong>
                                    {
                                      place.travel_time
                                    }
                                  </strong>
                                </div>
                              )}
                            </div>


                            {mapUrl && (
                              <a
                                href={
                                  mapUrl
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="property-travel-map-link"
                              >
                                <span>
                                  Open in
                                  Google Maps
                                </span>

                                <svg
                                  width="17"
                                  height="17"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M14 3h7v7" />
                                  <path d="M10 14 21 3" />
                                  <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
                                </svg>
                              </a>
                            )}
                          </article>
                        );
                      }
                    )}
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}