export interface Detection {
  left: number;
  top: number;
  width: number;
  height: number;
  conf: number;
  /** put the label inside the box (bottom-left) so it does not cover a neighbouring box */
  labelInside?: boolean;
}

// Simulated detections on road.jpg (same boxes as the original SmartCity.AI demo).
export const POTHOLE_DETECTIONS: Detection[] = [
  { left: 29, top: 17, width: 30, height: 18, conf: 0.79 },
  { left: 68, top: 36, width: 18, height: 9, conf: 0.72 },
  { left: 46, top: 43, width: 54, height: 56, conf: 0.35, labelInside: true },
];

interface DetectionBoxesProps {
  boxes: Detection[];
}

/** Gold frames over a photo; the parent must be `position: relative`. */
export function DetectionBoxes({ boxes }: DetectionBoxesProps) {
  return boxes.map((b, i) => (
    <span
      key={i}
      aria-hidden="true"
      className="det-box absolute rounded border-2 border-gold shadow-[0_0_0_1px_rgb(0_0_0/0.45),0_0_16px_rgb(242_183_5/0.5)]"
      style={{ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, height: `${b.height}%`, animationDelay: `${0.15 + i * 0.12}s` }}
    >
      <i
        className={`absolute bg-gold px-1.5 py-px text-[0.6875rem] font-bold whitespace-nowrap text-on-gold not-italic ${
          b.labelInside ? "bottom-0 left-0 rounded-tr" : "-top-5 -left-0.5 rounded-t rounded-br"
        }`}
      >
        Выбоина · {Math.round(b.conf * 100)}%
      </i>
    </span>
  ));
}
