"use client";

import Link from "next/link";


function buildLocationLine(location) {
  return [
    location?.city,
    location?.state,
    location?.pincode,
  ]
    .filter(Boolean)
    .join(", ");
}


function buildMapSearchUrl(address) {
  if (!address) {
    return null;
  }

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address
  )}`;
}


export default function PropertyLocation({
  location,
  propertyAddress,
}) {
  if (!location) {
    return null;
  }


  const address =
    propertyAddress ||
    location.address ||
    location.full_address ||
    null;


  const locationLine =
    buildLocationLine(location);


  const mapUrl =
    location.google_map_url ||
    buildMapSearchUrl(
      [
        address,
        locationLine,
      ]
        .filter(Boolean)
        .join(", ")
    );


  const hasContact =
    Boolean(
      location.contact_phone ||
      location.contact_email
    );


  return (
    <section
      id="location"
      className="property-location-section"
    >
      <div className="property-location-container">

        {/* Heading */}
        <div className="property-location-heading">
          <div>
            <span className="property-location-eyebrow">
              Location Overview
            </span>

            <h2>
              Discover the
              <br />

              <em>
                Neighbourhood
              </em>
            </h2>
          </div>

          <div className="property-location-heading-copy">
            <h3>
              {location.project_name}
            </h3>

            <p>
              Explore the project address,
              local connectivity, nearby city
              information and direct contact
              details before planning your
              private visit.
            </p>
          </div>
        </div>


        {/* Main content */}
        <div className="property-location-layout">

          {/* Left side */}
          <article className="property-location-address-card">
            <div className="property-location-card-label">
              <span className="property-location-card-icon">
                📍
              </span>

              <span>
                Property Location
              </span>
            </div>

            <h3>
              {address ||
                "Property address available on request"}
            </h3>

            {locationLine && (
              <p className="property-location-city-line">
                {locationLine}
              </p>
            )}

            <div className="property-location-details">
              {location.city && (
                <div>
                  <small>City</small>
                  <strong>
                    {location.city}
                  </strong>
                </div>
              )}

              {location.state && (
                <div>
                  <small>State</small>
                  <strong>
                    {location.state}
                  </strong>
                </div>
              )}

              {location.pincode && (
                <div>
                  <small>Pincode</small>
                  <strong>
                    {location.pincode}
                  </strong>
                </div>
              )}
            </div>

            {mapUrl && (
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="property-location-map-button"
              >
                <span>
                  Open in Google Maps
                </span>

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
                  <path d="M14 3h7v7" />
                  <path d="M10 14 21 3" />
                  <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
                </svg>
              </a>
            )}
          </article>


          {/* Right side */}
          <article className="property-location-contact-card">
            <div className="property-location-card-label">
              <span className="property-location-card-icon">
                ✦
              </span>

              <span>
                Private Visit
              </span>
            </div>

            <h3>
              Plan Your Property Visit
            </h3>

            <p>
              Connect directly with our
              property team for availability,
              directions and private site-visit
              assistance.
            </p>

            {hasContact ? (
              <div className="property-location-contact-list">

                {location.contact_phone && (
                  <a
                    href={`tel:${location.contact_phone}`}
                    className="property-location-contact-item"
                  >
                    <span className="property-location-contact-icon">
                      ☎
                    </span>

                    <span>
                      <small>
                        Call Property Team
                      </small>

                      <strong>
                        {location.contact_phone}
                      </strong>
                    </span>
                  </a>
                )}

                {location.contact_email && (
                  <a
                    href={`mailto:${location.contact_email}`}
                    className="property-location-contact-item"
                  >
                    <span className="property-location-contact-icon">
                      ✉
                    </span>

                    <span>
                      <small>
                        Email Enquiry
                      </small>

                      <strong>
                        {location.contact_email}
                      </strong>
                    </span>
                  </a>
                )}
              </div>
            ) : (
              <p className="property-location-no-contact">
                Contact information is
                available through the enquiry
                form.
              </p>
            )}

            <Link
              href="/contact"
              className="property-location-enquiry-button"
            >
              Send Property Enquiry
            </Link>
          </article>
        </div>


        {/* Trust strip */}
        <div className="property-location-trust-strip">
          <div>
            <span>✓</span>
            <p>
              <strong>
                Verified Location
              </strong>
              <small>
                Project and address details
              </small>
            </p>
          </div>

          <div>
            <span>✓</span>
            <p>
              <strong>
                Private Visits
              </strong>
              <small>
                Scheduled by appointment
              </small>
            </p>
          </div>

          <div>
            <span>✓</span>
            <p>
              <strong>
                Direct Assistance
              </strong>
              <small>
                Call or email our property team
              </small>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}