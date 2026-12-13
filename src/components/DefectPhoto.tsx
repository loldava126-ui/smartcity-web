import { CATEGORY_NAMES, type Category } from "@/data/defects";

/**
 * Real photos of each defect type, stored locally in public/img/defects.
 * Sources and licences are listed in README ("Фотографии").
 */
const CATEGORY_PHOTOS: Record<Category, { src: string; alt: string }> = {
  pothole: { src: "/img/defects/pothole.jpg", alt: "Выбоина в асфальте" },
  alligator: { src: "/img/defects/alligator.jpg", alt: "Асфальт, покрытый сеткой трещин" },
  long_crack: { src: "/img/defects/long_crack.jpg", alt: "Продольная трещина вдоль дороги" },
  trans_crack: { src: "/img/defects/trans_crack.jpg", alt: "Поперечная трещина поперёк полосы" },
  crack: { src: "/img/defects/crack.jpg", alt: "Трещины на мокром асфальте" },
  other: { src: "/img/defects/other.jpg", alt: "Разрушенная кромка асфальта с заплатой" },
};

interface DefectImageProps {
  category: Category;
  photoUrl?: string;
  address: string;
  className?: string;
}

/** User photo when there is one (added on /new), otherwise the photo of the category. */
export function DefectImage({ category, photoUrl, address, className = "" }: DefectImageProps) {
  const photo = CATEGORY_PHOTOS[category];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- blob: URLs of uploaded photos and fixed local demo photos
    <img
      src={photoUrl ?? photo.src}
      alt={`Фото дефекта: ${CATEGORY_NAMES[category]}, ${address}`}
      className={`object-cover ${className}`}
    />
  );
}
