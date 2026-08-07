import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-black text-white hover:bg-gray-800 active:bg-gray-900",
  outline:
    "bg-white text-black border border-black hover:bg-black hover:text-white",
  ghost:
    "bg-transparent text-black hover:bg-gray-100",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn(
        "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
