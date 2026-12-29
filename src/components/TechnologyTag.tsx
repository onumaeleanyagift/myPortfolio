import BrandIcon from "./BrandIcon";

type TechnologyTagProps = {
  name: string;
  className?: string;
  iconClassName?: string;
  showIcon?: boolean;
};

export default function TechnologyTag({
  name,
  className = "rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300",
  iconClassName = "h-3.5 w-3.5",
  showIcon = false,
}: TechnologyTagProps) {
  return (
    <span
      className={`inline-flex items-center ${showIcon ? "gap-1.5" : ""} ${className}`}
    >
      {showIcon && <BrandIcon name={name} className={iconClassName} />}
      {name}
    </span>
  );
}
