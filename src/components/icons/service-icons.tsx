import {
  BriefcaseBusiness,
  Car,
  CarFront,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  House,
  Motorbike,
  UserRound,
} from "lucide-react";
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { strokeWidth?: number };

/** Lucide has no auto-rickshaw or cow, so these two follow its 24px line style. */
function base({ strokeWidth = 2, ...props }: IconProps) {
  return {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...props,
  };
}

export function AutoRickshaw(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 17H3v-7a5 5 0 0 1 5-5h6l4 6h2.5a.5.5 0 0 1 .5.5V17h-1" />
      <path d="M8.5 17H16" />
      <path d="M14 5v6h4" />
      <path d="M3 11h11" />
      <circle cx="6.5" cy="17" r="2" />
      <circle cx="18" cy="17" r="2" />
    </svg>
  );
}

export function Cow(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9 6C7 6 5.5 5 5 3" />
      <path d="M15 6c2 0 3.5-1 4-3" />
      <path d="M8 13V7a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6" />
      <path d="M8 8H4.5c0 1.5 1.5 2.5 3.5 2.5" />
      <path d="M16 8h3.5c0 1.5-1.5 2.5-3.5 2.5" />
      <rect x="6.5" y="12.5" width="11" height="8" rx="4" />
      <path d="M10.5 9.5h.01" />
      <path d="M13.5 9.5h.01" />
      <path d="M10 16.5h.01" />
      <path d="M14 16.5h.01" />
    </svg>
  );
}

export const serviceIcons = {
  home: House,
  personal: UserRound,
  business: BriefcaseBusiness,
  vehicle: Car,
  twoWheeler: Motorbike,
  threeWheeler: AutoRickshaw,
  education: GraduationCap,
  health: HeartPulse,
  cattle: Cow,
  vehicleCover: CarFront,
  life: HeartHandshake,
};
