export const PROPERTY_TYPE_LABELS = {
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


export function humanizePropertyType(value) {
  if (!value) {
    return "Property";
  }

  return (
    PROPERTY_TYPE_LABELS[value] ||
    String(value)
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      )
  );
}


export function formatPropertyPrice(value) {
  if (value === null || value === undefined) {
    return "Price on request";
  }

  const amount = Number(value);

  if (Number.isNaN(amount)) {
    return String(value);
  }

  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }

  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)} Lakh`;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}