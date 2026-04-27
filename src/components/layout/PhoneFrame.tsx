import { cn } from "../../utils/cn";

export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh w-full bg-[#FAF7F2]">
      <div className="mx-auto w-full max-w-[430px]">
        <div className={cn("min-h-dvh bg-[#FAF7F2]")}>{children}</div>
      </div>
    </div>
  );
}

