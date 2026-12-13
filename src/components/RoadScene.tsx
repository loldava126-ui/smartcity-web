interface RoadSceneProps {
  label: string;
  className?: string;
}

/**
 * Drawn asphalt with three potholes and cracks (3:2, same style as DefectIllustration).
 * The potholes sit under POTHOLE_DETECTIONS, so the demo boxes frame them.
 */
export function RoadScene({ label, className }: RoadSceneProps) {
  return (
    <svg viewBox="0 0 678 452" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice" className={className}>
      <rect width="678" height="452" fill="#6b737d" />
      <path d="M0 0h678v46H0z" fill="#8a9299" />
      <path d="M0 46h678v10H0z" fill="#4c535b" />
      <path
        d="M40 120h3M110 260h3M170 400h3M250 210h3M600 90h3M640 150h3M420 60h3M80 340h3M210 320h3M620 420h3M360 240h3"
        stroke="#9aa2ab"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M90 452 150 56" stroke="#e9e3c8" strokeWidth="8" strokeDasharray="44 34" />
      {/* cracks */}
      <path d="M20 200l40 18 25-14 30 22 20-8M60 218l-6 30M40 300l35-10 20 25 30-6" stroke="#1b1f24" strokeWidth="4" fill="none" strokeLinejoin="round" />
      <path d="M420 120l-14 22 10 18-12 20" stroke="#1b1f24" strokeWidth="4" fill="none" strokeLinejoin="round" />
      {/* pothole 1 (box 79%) */}
      <ellipse cx="298" cy="118" rx="92" ry="32" fill="#2b3138" />
      <ellipse cx="298" cy="114" rx="78" ry="22" fill="#4a5a68" />
      <path d="M250 110c25-6 60-6 90 2" stroke="#c9d6df" strokeWidth="3" fill="none" opacity=".5" strokeLinecap="round" />
      {/* pothole 2 (box 72%) */}
      <ellipse cx="522" cy="184" rx="50" ry="15" fill="#2b3138" />
      <ellipse cx="522" cy="182" rx="40" ry="9" fill="#1b1f24" />
      {/* pothole 3 (large box 35%) */}
      <path d="M340 300c30-70 160-90 260-60 60 18 80 80 60 130-26 60-150 80-250 60-70-14-96-70-70-130z" fill="#2b3138" />
      <path d="M362 304c26-56 140-74 228-48 50 15 66 66 50 106-22 50-130 66-216 50-60-12-84-60-62-108z" fill="#4a5a68" />
      <path d="M400 300c50-10 120-8 170 6M420 350c60 6 130 2 180-10" stroke="#c9d6df" strokeWidth="4" fill="none" opacity=".45" strokeLinecap="round" />
    </svg>
  );
}
