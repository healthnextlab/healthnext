import logo from "@/assets/logo.png";

interface LogoProps {
  className?: string;
  variant?: "default" | "white";
}

const Logo = ({ className = "", variant = "default" }: LogoProps) => {
  return (
    <img
      src={logo}
      alt="HealthNext"
      className={`h-10 w-auto object-contain ${variant === "white" ? "brightness-0 invert" : ""} ${className}`}
    />
  );
};

export default Logo;
