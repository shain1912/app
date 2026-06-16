import React from "react";
import { color } from "../../theme/tokens";

// 라인아트 아이콘 글리프 (영상③). outline, CV 강의용 세트.
export type IconName = "camera" | "image" | "box" | "layers" | "target" | "play" | "browser" | "video";

export const LineIcon: React.FC<{ name: IconName; size?: number; stroke?: number; c?: string }> = ({
  name,
  size = 48,
  stroke = 2.4,
  c = color.violetSoft,
}) => {
  const G: Record<IconName, React.ReactNode> = {
    camera: (
      <>
        <path d="M6 16 h7 l3-4 h8 l3 4 h7 a3 3 0 0 1 3 3 v18 a3 3 0 0 1-3 3 H6 a3 3 0 0 1-3-3 V19 a3 3 0 0 1 3-3 z" />
        <circle cx="24" cy="28" r="8" />
      </>
    ),
    image: (
      <>
        <rect x="6" y="9" width="36" height="30" rx="4" />
        <circle cx="16" cy="19" r="3.5" />
        <path d="M9 36 L21 24 L30 33 L36 28 L42 34" />
      </>
    ),
    box: (
      <>
        <path d="M9 9 h7 M9 9 v7 M39 9 h-7 M39 9 v7 M9 39 h7 M9 39 v-7 M39 39 h-7 M39 39 v-7" />
        <rect x="17" y="17" width="14" height="14" rx="2" />
      </>
    ),
    layers: (
      <>
        <path d="M24 8 L42 17 L24 26 L6 17 Z" />
        <path d="M6 24 L24 33 L42 24" />
        <path d="M6 31 L24 40 L42 31" />
      </>
    ),
    target: (
      <>
        <circle cx="24" cy="24" r="15" />
        <circle cx="24" cy="24" r="7" />
        <path d="M24 4 v8 M24 36 v8 M4 24 h8 M36 24 h8" />
      </>
    ),
    play: (
      <>
        <circle cx="24" cy="24" r="17" />
        <path d="M20 17 L31 24 L20 31 Z" fill={c} />
      </>
    ),
    browser: (
      <>
        <rect x="6" y="9" width="36" height="30" rx="4" />
        <path d="M6 17 H42" />
        <circle cx="11" cy="13" r="1.3" />
        <circle cx="16" cy="13" r="1.3" />
      </>
    ),
    video: (
      <>
        <rect x="5" y="13" width="26" height="22" rx="3" />
        <path d="M31 20 L43 14 V34 L31 28 Z" />
      </>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <g fill="none" stroke={c} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        {G[name]}
      </g>
    </svg>
  );
};
