import Link from "next/link";

import {
  getMediaUrl,
  handleImageError,
  VILLA_FALLBACK_IMAGE,
} from "../../lib/media";

import {
  formatPropertyPrice,
  humanizePropertyType,
} from "../../lib/property";


export default function SimilarProperties({
  properties = [],
}) {
  if (!properties.length) {
    return null;
  }

  return (
    <section className="property-detail-section property-detail-soft-section">
      <div className="property-detail-section-head">
        <span>You may also like</span>

        <h2>
          Similar properties to explore
        </h2>
      </div>

      <div className="similar-property-grid">
        {properties.map((property) => (
          <Link
            key={property.id}
            href={`/properties/${property.slug}`}
            className="similar-property-card"
          >
            <div>
              <img
                src={getMediaUrl(
                  property.primary_image_url,
                  VILLA_FALLBACK_IMAGE
                )}
                alt={property.title}
                onError={(event) =>
                  handleImageError(
                    event,
                    VILLA_FALLBACK_IMAGE
                  )
                }
              />

              <span>
                {humanizePropertyType(
                  property.property_type
                )}
              </span>
            </div>

            <section>
              <h3>{property.title}</h3>

              <p>
                {formatPropertyPrice(
                  property.price
                )}
              </p>

              <strong>
                View property →
              </strong>
            </section>
          </Link>
        ))}
      </div>
    </section>
  );
}