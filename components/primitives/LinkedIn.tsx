/**
 * LinkedIn link target + glyph, shared by the homepage Contact sections
 * (desktop + mobile) and the /approach Contact band. The glyph is drawn in
 * the same outline style as the Instagram glyph beside it: a 24-unit
 * rounded square (rx 5) with the "in" mark in strokes, all currentColor so
 * it follows each section's --fg.
 */
export const LINKEDIN_URL = "https://www.linkedin.com/in/nathaniel-robert-jones/";
export const LINKEDIN_LABEL = "LinkedIn — Nathaniel Robert Jones";

export function LinkedInGlyph({
  size = "100%",
  strokeWidth = 1.5,
}: {
  size?: number | string;
  strokeWidth?: number;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="8.25" cy="8.25" r="0.9" fill="currentColor" stroke="none" />
      <path d="M8.25 11v5.5" />
      <path d="M11.75 16.5V11" />
      <path d="M11.75 13.6a2.6 2.6 0 0 1 5.2 0v2.9" />
    </svg>
  );
}

/** Where and how the user works: the desktop footer's status label. */
export const WORK_STATUS = "Los Angeles · remote · open to full-time and freelance";
/** Phone footer version: the full line won't fit a phone's width, so it is
 *  split around the footer rule (replacing SENIOR DESIGNER / © 2026). */
export const WORK_STATUS_PHONE = ["LA · remote", "Full-time + freelance"] as const;
