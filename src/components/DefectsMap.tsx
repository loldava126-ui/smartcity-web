"use client";

import "leaflet/dist/leaflet.css";
import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";
import { CATEGORY_NAMES, CITY, SEVERITY_COLORS, STATUS_NAMES, type Defect } from "@/data/defects";

interface DefectsMapProps {
  defects: Defect[];
}

/** Leaflet map; loaded only in the browser through next/dynamic (Leaflet needs window). */
export default function DefectsMap({ defects }: DefectsMapProps) {
  return (
    <MapContainer center={CITY.center} zoom={13} scrollWheelZoom={false} className="size-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">участники OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      {defects.map((d) => (
        <CircleMarker
          key={d.id}
          center={[d.lat, d.lng]}
          radius={d.severity >= 4 ? 11 : 9}
          pathOptions={{ color: "#fff", weight: 3, fillColor: SEVERITY_COLORS[d.severity], fillOpacity: d.status === "closed" ? 0.45 : 0.95 }}
        >
          <Popup>
            <b>
              №{d.id} · {CATEGORY_NAMES[d.category]}
            </b>
            <br />
            {d.address}
            <br />
            Серьёзность {d.severity} из 5 · {STATUS_NAMES[d.status]}
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
