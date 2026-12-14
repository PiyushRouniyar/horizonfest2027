import type { GameConfig } from "@/config/tournament";

export function GameMotifIcon({
  gameId,
  className = "h-4 w-4",
}: {
  gameId: GameConfig["id"];
  className?: string;
}) {
  switch (gameId) {
    case "free-fire":
      // Tactical sidearm + target reticle silhouette
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M3 8h15l2 2-1.5 2H11l-1.5 6H6l1.2-6H4.5L3 10.5V8Z" />
          <path d="M12.5 12v2.2h2.2" />
          <path d="M19 5.5v2" />
          <path d="M21 7.5h-2" />
        </svg>
      );
    case "pubg-mobile":
      // Scoped tactical assault rifle silhouette
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M2 12h16l3-1.2V12l-3 1.2H14l-.8 4.8h-2.5l.6-4.8H8.5l-.8 3.2H5.5l.4-3.2H3.5L2 14.5V12Z" />
          <path d="M9 8.5h5v2.2H9z" />
          <path d="M11.5 10.7V12" />
        </svg>
      );
    case "fc26":
      // Match football geometry
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 7.5L16.2 10.5L14.6 15.3H9.4L7.8 10.5L12 7.5Z" />
          <path d="M12 2.5v5" />
          <path d="M20.8 8.8l-4.6 1.7" />
          <path d="M17.5 19.7l-2.9-4.4" />
          <path d="M6.5 19.7l2.9-4.4" />
          <path d="M3.2 8.8l4.6 1.7" />
        </svg>
      );
    case "gta6":
      // Sleek sports coupe car profile
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M3.5 14.5l2.1-4.5c.6-1.2 1.8-2 3.1-2h6.4c1.3 0 2.5.7 3.2 1.8l2.2 3.4 1.5.7c.3.2.5.5.5.9v1.7h-2.2" />
          <path d="M6.8 16.5h9.6" />
          <path d="M2 16.5h1.5" />
          <circle cx="6.8" cy="16.5" r="2" />
          <circle cx="17.8" cy="16.5" r="2" />
          <path d="M8.5 11.5h7" />
        </svg>
      );
  }
}
