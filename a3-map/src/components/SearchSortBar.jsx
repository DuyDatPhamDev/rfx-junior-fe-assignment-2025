import { useState } from "react";

export default function SearchSortBar({ onSearch, onSort }) {
  const [query, setQuery] = useState("");

  return (
    <div className="flex space-x-2">
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          onSearch(e.target.value);
        }}
        placeholder="Tìm kiếm địa điểm..."
        className="border p-2 flex-1 rounded"
      />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => onSort("asc")}
      >
        ↑ Rating
      </button>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => onSort("desc")}
      >
        ↓ Rating
      </button>
    </div>
  );
}
