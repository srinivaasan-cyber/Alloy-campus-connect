import { useMemo, useState } from "react";
import { cn } from "../utils/cn";

export default function TagInput({
  tags,
  onChange,
  placeholder,
  maxTags,
  inputMode,
}: {
  tags: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  const [value, setValue] = useState("");

  const atLimit = typeof maxTags === "number" ? tags.length >= maxTags : false;

  const normalizedValue = useMemo(() => value.replace(/,/g, " ").trim(), [value]);

  const tryAdd = () => {
    if (atLimit) return;
    const parts = normalizedValue
      .split(" ")
      .map((p) => p.trim())
      .filter(Boolean);
    if (!parts.length) return;

    const next = [...tags];
    for (const p of parts) {
      if (atLimit) break;
      const candidate = p;
      if (next.some((t) => t.toLowerCase() === candidate.toLowerCase())) continue;
      next.push(candidate);
    }

    onChange(next);
    setValue("");
  };

  const removeTag = (tag: string) => onChange(tags.filter((t) => t !== tag));

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
          >
            {tag}
            <button
              type="button"
              className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-blue-200 bg-white text-[10px] text-blue-700 hover:bg-blue-100"
              onClick={() => removeTag(tag)}
              aria-label={`Remove ${tag}`}
            >
              ×
            </button>
          </span>
        ))}
      </div>

      <div className="mt-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              tryAdd();
            }
            if (e.key === "," || e.key === "Comma") {
              e.preventDefault();
              tryAdd();
            }
          }}
          disabled={atLimit}
          placeholder={placeholder ?? "Add a tag"}
          className={cn(
            "h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-200",
            atLimit && "opacity-60",
          )}
          inputMode={inputMode}
        />
        {atLimit ? (
          <div className="mt-1 text-[11px] font-semibold text-gray-500">Max {maxTags} tags reached</div>
        ) : null}
      </div>
    </div>
  );
}

