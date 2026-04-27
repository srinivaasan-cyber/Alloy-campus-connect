import { cn } from "../../utils/cn";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200",
        className,
      )}
    />
  );
}

