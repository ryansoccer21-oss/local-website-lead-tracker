import { SearchResult } from "@/lib/types";

const CHELMSFORD_CENTER = {
  latitude: 42.5998,
  longitude: -71.3673,
};

const RADIUS_METERS = 40234;

type GooglePlace = {
  id: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  websiteUri?: string;
  googleMapsUri?: string;
  primaryTypeDisplayName?: { text?: string };
};

export async function searchNoWebsiteListed(query: string): Promise<SearchResult[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_PLACES_API_KEY is not configured.");
  }

  const response = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask":
        "places.id,places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.websiteUri,places.googleMapsUri,places.primaryTypeDisplayName",
    },
    body: JSON.stringify({
      textQuery: `${query} near Chelmsford, MA`,
      locationBias: {
        circle: {
          center: CHELMSFORD_CENTER,
          radius: RADIUS_METERS,
        },
      },
      maxResultCount: 20,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Google Places search failed: ${details}`);
  }

  const data = (await response.json()) as { places?: GooglePlace[] };

  return (data.places ?? [])
    .filter((place) => !place.websiteUri)
    .map((place) => ({
      place_id: place.id,
      name: place.displayName?.text ?? "Unnamed business",
      address: place.formattedAddress ?? "Address not listed",
      phone: place.nationalPhoneNumber ?? null,
      category: place.primaryTypeDisplayName?.text ?? null,
      google_maps_url: place.googleMapsUri ?? null,
      website_status: "No Website Listed",
    }));
}
