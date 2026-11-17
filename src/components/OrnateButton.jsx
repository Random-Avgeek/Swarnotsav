import React from 'react';
import { motion } from 'framer-motion';

/**
 * Ornate heraldic royal action badge
 * Features:
 * - Chamfered corners (clipped heraldic edges)
 * - Double metallic filigree border
 * - Deep obsidian/gold jewel gradient with subtle inner glow
 * - Tactile hover and tap feedback
 * - Minimum 44px touch targets
 */
export const OrnateButton = ({
  children,
  onClick,
  href,
  target = "_blank",
  rel = "noopener noreferrer",
  variant = "primary", // "primary" | "secondary" | "subtle"
  size = "md", // "sm" | "md" | "lg"
  icon: Icon,
  className = "",
  disabled = false,
  ariaLabel,
}) => {
  const sizeClasses = {
    sm: "min-h-[44px] px-5 py-2 text-xs tracking-wider",
    md: "min-h-[48px] px-7 py-3 text-sm tracking-widest",
    lg: "min-h-[54px] px-9 py-4 text-base tracking-widest",
  };

  const variantStyles = {
    // Glowing gold metallic badge
    primary: {
      outerBg: "bg-gradient-to-r from-[#AA771C] via-[#FCF6BA] to-[#BF953F] p-[1.5px]",
      innerBg: "bg-gradient-to-b from-[#1C150A] via-[#0E0B06] to-[#181106]",
      textColor: "text-[#FCF6BA] group-hover:text-white",
      glow: "hover:shadow-[0_0_25px_rgba(252,246,186,0.35)]",
      doubleBorder: "border border-[#BF953F]/40",
      accentDot: "bg-[#FCF6BA]",
    },
    // Rich royal obsidian with warm gold accents
    secondary: {
      outerBg: "bg-gradient-to-r from-[#443314] via-[#B38728] to-[#443314] p-[1.5px]",
      innerBg: "bg-[#090704]/90 hover:bg-[#120E08]",
      textColor: "text-[#E6CA65] group-hover:text-[#FCF6BA]",
      glow: "hover:shadow-[0_0_20px_rgba(179,135,40,0.3)]",
      doubleBorder: "border border-[#8A6014]/40",
      accentDot: "bg-[#D4AF37]",
    },
    // Lustrous gold solid action
    goldSolid: {
      outerBg: "bg-gradient-to-r from-[#8A6014] via-[#FCF6BA] to-[#AA771C] p-[1.5px]",
      innerBg: "bg-gradient-to-r from-[#BF953F] via-[#E6CA65] to-[#B38728] hover:brightness-110",
      textColor: "text-[#1A1204] font-bold",
      glow: "hover:shadow-[0_0_30px_rgba(252,246,186,0.5)]",
      doubleBorder: "border border-[#FCF6BA]/60",
      accentDot: "bg-[#3D2908]",
    }
  };

  const currentVariant = variantStyles[variant] || variantStyles.primary;

  const content = (
    <span className="relative z-10 flex items-center justify-center gap-2.5 font-sans font-semibold uppercase">
      {Icon && (
        <Icon className="w-4 h-4 transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_5px_rgba(252,246,186,0.5)]" />
      )}
      <span className="relative">
        {children}
        {/* Subtle underline shimmer */}
        <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-gradient-to-r from-transparent via-[#FCF6BA] to-transparent group-hover:w-full transition-all duration-300" />
      </span>
      {/* Heraldic diamond accent */}
      <span className={`w-1.5 h-1.5 rotate-45 ${currentVariant.accentDot} transition-transform duration-300 group-hover:rotate-90 shadow-sm`} />
    </span>
  );

  const buttonClasses = `
    group relative inline-flex items-center justify-center
    cursor-pointer select-none
    chamfer-sm transition-all duration-300
    ${currentVariant.outerBg}
    ${currentVariant.glow}
    ${disabled ? "opacity-50 pointer-events-none" : "active:scale-[0.98]"}
    ${className}
  `;

  const innerClasses = `
    relative w-full h-full flex items-center justify-center
    chamfer-sm
    ${sizeClasses[size]}
    ${currentVariant.innerBg}
    ${currentVariant.textColor}
    ${currentVariant.doubleBorder}
    transition-all duration-300
  `;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={buttonClasses}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className={innerClasses}>
          {content}
        </span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={buttonClasses}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className={innerClasses}>
        {content}
      </span>
    </motion.button>
  );
};
