import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet.heat";

const HeatLayer = ({ points }) => {

    const map = useMap();

    useEffect(() => {

        if (!points || points.length === 0) {
            return;
        }

        const heatPoints = points.map((point) => [

            point.latitude,
            point.longitude,
            point.count || 1

        ]);

        console.log(
            "Heat Points:",
            heatPoints
        );

        const heatLayer = L.heatLayer(
            heatPoints,
            {
                radius: 50,
                blur: 30,
                maxZoom: 18,
                minOpacity: 0.4,
                gradient: {
                    0.2: "blue",
                    0.4: "lime",
                    0.6: "yellow",
                    0.8: "orange",
                    1.0: "red"
                }
            }
        );

        heatLayer.addTo(map);

        return () => {

            map.removeLayer(
                heatLayer
            );

        };

    }, [map, points]);

    return null;
};

export default HeatLayer;