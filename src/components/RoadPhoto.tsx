interface RoadPhotoProps {
  label: string;
  className?: string;
}

/**
 * Real photo of a broken road with potholes and puddles (public/img/road.jpg, 3:2).
 * The potholes sit under POTHOLE_DETECTIONS, so the demo boxes frame them.
 */
export function RoadPhoto({ label, className = "" }: RoadPhotoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- fixed local demo photo, no image optimiser needed
    <img src="/img/road.jpg" alt={label} width={678} height={452} className={`object-cover ${className}`} />
  );
}
