"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

export default function FilterByTitle() {
  const router = useRouter();
  const searchParams = useSearchParams();
  return (
    <search>
      <label className="flex min-h-12 items-center gap-2.5 rounded-full bg-white px-4.5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
        <Search size={20} aria-hidden="true" className="shrink-0 text-muted" />
        <span className="sr-only">Cerca tra le lezioni</span>
        <input
          type="search"
          placeholder="Cerca per titolo"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
          defaultValue={searchParams.get("title") ?? ""}
          onChange={(event) => {
            const value = event.target.value;
            const url = value ? `?title=${encodeURIComponent(value)}` : "";
            router.replace(`/review${url}`);
          }}
        />
      </label>
    </search>
  );
}
