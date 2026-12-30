
"use client";

const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  onClick,
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = "",
  ...props
}) => {
  // Base styles shared by every button
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  // Button variants
  const variants = {
    primary:
      "bg-[#133822] text-white hover:bg-[#247946] cursor-pointer focus-visible:ring-black",

    secondary:
      "bg-[#6E3541] text-neutral-900 hover:bg-[#775A13] focus-visible:ring-neutral-400 cursor-pointer",

    outline:
      "border border-neutral-300 cursor-pointer bg-transparent text-neutral-900 hover:bg-neutral-100 focus-visible:ring-neutral-400",

    ghost:
      "bg-transparent text-neutral-900 cursor-pointer hover:bg-neutral-100 focus-visible:ring-neutral-400",

    danger:
      "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",
  };

  // Button sizes
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`
        ${baseStyles}
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {/* Loading spinner */}
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}

      {/* Left icon */}
      {!loading && leftIcon && (
        <span className="flex items-center">{leftIcon}</span>
      )}

      {/* Button content */}
      {children}

      {/* Right icon */}
      {!loading && rightIcon && (
        <span className="flex items-center">{rightIcon}</span>
      )}
    </button>
  );
};

export default Button;
