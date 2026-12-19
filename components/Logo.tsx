// The bF mark. Same shape and gradient as public/logo.svg; app/icon.svg is a
// version with a wider gap between the letters so it stays open at 16px.
const PATH =
  "M444.5 705 613.3 623.5V887A355.4 355.4 0 0 1 931 860V1057A186.5 186.5 0 1 0 986.3 1190V815A298 298 0 0 1 1155 546.4L1488 386V573.5L1226.5 699.7A128.7 128.7 0 0 0 1155.3 815V917L1404.3 797V985L1155.3 1106V1190A355.4 355.4 0 0 1 444.5 1190Z";
const STOPS = [[0, "#01f2d3"], [0.33, "#0cd6d9"], [0.54, "#1ab7e3"], [0.76, "#2a98eb"], [1, "#397bf4"]] as const;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="366 366 1200 1200"><defs><linearGradient id="bf" gradientUnits="userSpaceOnUse" x1="579" y1="579" x2="1195" y2="1195">${STOPS.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs><path fill="url(#bf)" d="${PATH}"/></svg>`;

// For next/og images, which need the mark as an <img>.
export const LOGO_SRC = `data:image/svg+xml,${encodeURIComponent(svg)}`;

export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="366 366 1200 1200" aria-hidden="true">
      <defs>
        <linearGradient id="bf-mark" gradientUnits="userSpaceOnUse" x1="579" y1="579" x2="1195" y2="1195">
          {STOPS.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
        </linearGradient>
      </defs>
      <path fill="url(#bf-mark)" d={PATH} />
    </svg>
  );
}
