import { CATEGORY_NAMES, type Category } from "@/data/defects";

interface DefectIllustrationProps {
  category: Category;
  className?: string;
}

// Simple drawn road surface per category (no downloaded photos).
const DRAWINGS: Record<Category, React.ReactNode> = {
  pothole: (
    <>
      <ellipse cx="160" cy="125" rx="70" ry="34" fill="#2b3138" />
      <ellipse cx="160" cy="120" rx="58" ry="24" fill="#1b1f24" />
      <path d="M95 118c10-8 22-6 30 2M200 140c12 4 20 2 28-6" stroke="#59616b" strokeWidth="3" fill="none" />
    </>
  ),
  alligator: (
    <path
      d="M70 80l40 20 30-25 40 20 35-15 30 25M80 120l35-20 25 30 40-15 30 25 40-20M90 160l30-30 30 20 35-25 30 30 35-20M110 100l5 30M180 95l-5 35M240 110l-10 25"
      stroke="#1b1f24"
      strokeWidth="4"
      fill="none"
      strokeLinejoin="round"
    />
  ),
  long_crack: <path d="M160 15l-8 30 12 25-10 30 9 28-12 32 10 28-6 22" stroke="#1b1f24" strokeWidth="5" fill="none" strokeLinejoin="round" />,
  trans_crack: <path d="M20 110l35-8 30 12 35-10 30 9 40-12 35 10 30-8 35 6" stroke="#1b1f24" strokeWidth="5" fill="none" strokeLinejoin="round" />,
  crack: <path d="M70 40l30 30-5 25 35 25 10 30 40 20M135 120l30-10 20-30" stroke="#1b1f24" strokeWidth="4.5" fill="none" strokeLinejoin="round" />,
  other: (
    <>
      <circle cx="160" cy="112" r="46" fill="#4a525c" stroke="#1b1f24" strokeWidth="5" />
      <path d="M128 98h64M122 112h76M128 126h64" stroke="#2b3138" strokeWidth="4" />
    </>
  ),
};

export function DefectIllustration({ category, className }: DefectIllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 220"
      role="img"
      aria-label={`Иллюстрация: ${CATEGORY_NAMES[category]}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <rect width="320" height="220" fill="#6b737d" />
      <path d="M30 40h2M90 70h2M250 50h2M280 150h2M40 170h2M200 30h2M120 190h2M300 90h2" stroke="#9aa2ab" strokeWidth="3" strokeLinecap="round" />
      <path d="M0 200h320" stroke="#e9e3c8" strokeWidth="6" strokeDasharray="34 22" />
      {DRAWINGS[category]}
    </svg>
  );
}

interface DefectImageProps {
  category: Category;
  photoUrl?: string;
  address: string;
  className?: string;
}

/** User photo when there is one (added on /new), otherwise the category illustration. */
export function DefectImage({ category, photoUrl, address, className = "" }: DefectImageProps) {
  if (photoUrl)
    return (
      // eslint-disable-next-line @next/next/no-img-element -- blob: URLs of uploaded photos cannot go through next/image
      <img src={photoUrl} alt={`Фото дефекта: ${CATEGORY_NAMES[category]}, ${address}`} className={`object-cover ${className}`} />
    );
  return <DefectIllustration category={category} className={className} />;
}
