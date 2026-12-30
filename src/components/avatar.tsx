import Image from "next/image";

export function Avatar({
  src,
  name,
  size = "md",
}: {
  src?: string | null;
  name?: string;
  size?: "md" | "lg";
}) {
  const className = `avatar${size === "lg" ? " avatar-lg" : ""}`;

  if (src) {
    return (
      <Image
        src={src}
        alt={name ? `Foto de ${name}` : "Foto de perfil"}
        width={size === "lg" ? 72 : 40}
        height={size === "lg" ? 72 : 40}
        className={className}
        unoptimized
        style={{ objectFit: "cover" }}
      />
    );
  }

  return (
    <span className={`${className} avatar-empty`} aria-hidden="true">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5 19.2c0-3.3 3.1-5.7 7-5.7s7 2.4 7 5.7v.8H5v-.8z" />
      </svg>
    </span>
  );
}
