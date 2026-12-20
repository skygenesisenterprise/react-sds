"use client";

import { SearchBar } from "@skygenesisenterprise/react-sds/SearchBar";
import { useRouter } from "@/i18n/navigation";
import { searchPath } from "@/lib/site-structure";

/**
 * Portal search input. The behaviour comes from the SDS `SearchBar`; on submit
 * the query is pushed to the localized `/search` route which renders the
 * results (empty state while the search index is not wired).
 */
export function PortalSearchBar({
  label,
  defaultValue,
  placeholder,
}: {
  label: string;
  defaultValue?: string;
  /** Overrides the SDS default placeholder (translated “Search”). */
  placeholder?: string;
}) {
  const router = useRouter();

  const handleSearch = (text: string) => {
    const query = text.trim();
    router.push(query ? `${searchPath}?q=${encodeURIComponent(query)}` : searchPath);
  };

  return (
    <SearchBar
      big
      label={label}
      defaultValue={defaultValue}
      renderInput={(params) => (
        <input {...params} placeholder={placeholder ?? params.placeholder} />
      )}
      onButtonClick={handleSearch}
    />
  );
}
