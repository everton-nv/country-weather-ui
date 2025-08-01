import { Search } from "lucide-react";
import { Input } from "../components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  searchCountry: () => void;
  placeholder?: string;
}

export const SearchBar = ({
  value,
  onChange,
  searchCountry,
  placeholder = "Search countries...",
}: SearchBarProps) => {
  // Handles Enter key press
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      searchCountry();
    }
  };

  return (
    <div className="relative group">
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="pl-12 h-14 text-lg border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-card shadow-md hover:shadow-lg transition-all duration-300"
      />
      <div>
        <button
          onClick={searchCountry}
          className="absolute left-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground group-focus-within:text-primary hover:text-blue-600 transition-colors"
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};
