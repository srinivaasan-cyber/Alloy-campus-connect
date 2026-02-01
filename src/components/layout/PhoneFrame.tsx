import { cn } from "../../utils/cn";

export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh w-full bg-zinc-950">
      <div className="mx-auto w-full max-w-[430px]">
        <div className={cn("min-h-dvh bg-zinc-950")}>{children}</div>
      </div>
    </div>
  );
}

