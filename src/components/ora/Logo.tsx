import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/ora-logo.png.asset.json";

export function Logo({ className = "", size = 56 }: { className?: string; size?: number }) {
  return (
    <Link
      to="/"
      aria-label="ORA — Architecture, Interior, Construction"
      className={`inline-flex items-center leading-none ${className}`}
    >
      <img
        src={logoAsset.url}
        alt="ORA Architecture"
        width={size * 2}
        height={size}
        style={{ height: size, width: "auto" }}
        className="block select-none"
        draggable={false}
      />
    </Link>
  );
}
