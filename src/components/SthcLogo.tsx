import React from "react";
import headerLogo from "../assets/images/regenerated_image_1783591288853.png";
import footerLogo from "../assets/images/regenerated_image_1783591290303.png";

interface SthcLogoProps {
  className?: string;
  showText?: boolean;
  variant?: "header" | "footer";
  src?: string;
}

export default function SthcLogo({ 
  className = "h-12 w-12", 
  showText = true,
  variant = "header",
  src
}: SthcLogoProps) {
  const logoSrc = src || (variant === "footer" ? footerLogo : headerLogo);

  return (
    <img
      src={logoSrc}
      alt="STHC Logo"
      className={`${className} object-contain`}
      referrerPolicy="no-referrer"
    />
  );
}

