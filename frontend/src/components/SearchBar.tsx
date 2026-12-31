interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search todos by title..."
        aria-label="Search todos by title"
        className="input input-bordered input-sm w-full"
      />
      {value && (
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => onChange("")}
        >
          Clear
        </button>
      )}
    </div>
  );
}
