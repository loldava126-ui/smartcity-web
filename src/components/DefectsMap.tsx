"use client";

import "leaflet/dist/leaflet.css";
import type { CircleMarker as LeafletCircleMarker } from "leaflet";
import { useEffect, useRef, type RefObject } from "react";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap, ZoomControl } from "react-leaflet";
import { CATEGORY_NAMES, CITY, SEVERITY_COLORS, STATUS_NAMES, type Defect } from "@/data/defects";

/** Ask the map to show one defect; `n` changes on every request so the same row works twice. */
export interface FocusRequest {
  id: number;
  n: number;
}

interface DefectsMapProps {
  defects: Defect[];
  focus: FocusRequest | null;
}

type MarkerMap = RefObject<Record<number, LeafletCircleMarker | null>>;

function FlyToMarker({ focus, markers }: { focus: FocusRequest | null; markers: MarkerMap }) {
  const map = useMap();
  useEffect(() => {
    const marker = focus && markers.current[focus.id];
    if (!marker) return;
    map.flyTo(marker.getLatLng(), 16, { duration: 0.6 });
    map.once("moveend", () => marker.openPopup());
  }, [focus, map, markers]);
  return null;
}

/** Leaflet map; loaded only in the browser through next/dynamic (Leaflet needs window). */
export default function DefectsMap({ defects, focus }: DefectsMapProps) {
  const markers = useRef<Record<number, LeafletCircleMarker | null>>({});
  return (
    <MapContainer center={CITY.center} zoom={13} scrollWheelZoom={false} zoomControl={false} className="size-full">
      <ZoomControl position="topleft" zoomInTitle="Приблизить" zoomOutTitle="Отдалить" />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">участники OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      {defects.map((d) => (
        <CircleMarker
          key={d.id}
          ref={(m) => {
            markers.current[d.id] = m;
          }}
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
      <FlyToMarker focus={focus} markers={markers} />
    </MapContainer>
  );
}
