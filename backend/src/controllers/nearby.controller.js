import axios from "axios";
import { asynchandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

// Distance in KM
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth radius in KM

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
    );

    return Number((R * c).toFixed(2));
};

const getNearbyPlaces = asynchandler(async (req, res) => {

    const { lat, lng } = req.query;

    if (!lat || !lng) {
        throw new ApiError(
            400,
            "Latitude and Longitude are required"
        );
    }

    const [policeResponse, hospitalResponse] = await Promise.all([
        axios.get(
            "https://api.geoapify.com/v2/places",
            {
                params: {
                    categories: "service.police",
                    filter: `circle:${lng},${lat},15000`,
                    limit: 20,
                    apiKey: process.env.GEOAPIFY_API_KEY
                }
            }
        ),

        axios.get(
            "https://api.geoapify.com/v2/places",
            {
                params: {
                    categories: "healthcare.hospital",
                    filter: `circle:${lng},${lat},15000`,
                    limit: 20,
                    apiKey: process.env.GEOAPIFY_API_KEY
                }
            }
        )
    ]);

    const policeStations = policeResponse.data.features
        .map(place => ({
            name: place.properties.name || "Unknown",
            address: place.properties.formatted || "Address not available",
            latitude: place.properties.lat,
            longitude: place.properties.lon,
            distanceKm: calculateDistance(
                Number(lat),
                Number(lng),
                place.properties.lat,
                place.properties.lon
            )
        }))
        .sort((a, b) => a.distanceKm - b.distanceKm);

    const hospitals = hospitalResponse.data.features
        .map(place => ({
            name: place.properties.name || "Unknown",
            address: place.properties.formatted || "Address not available",
            latitude: place.properties.lat,
            longitude: place.properties.lon,
            distanceKm: calculateDistance(
                Number(lat),
                Number(lng),
                place.properties.lat,
                place.properties.lon
            )
        }))
        .sort((a, b) => a.distanceKm - b.distanceKm);

    return res.status(200).json(
    new ApiResponse(
        200,
        {
            policeStations,
            hospitals,
            note: "Results depend on available map data."
        },
        "Nearby places fetched successfully"
    )
);
});

export {
    getNearbyPlaces
};