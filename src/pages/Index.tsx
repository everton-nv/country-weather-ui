import { useState, useMemo, useEffect } from "react";
import { SearchBar } from "../components/SearchBar";
import { CountryCard } from "../components/CountryCard";
import { CountryModal } from "../components/CountryModal";
import { type Country } from "../data/countries";
import mondaySdk from "monday-sdk-js";

const monday = mondaySdk();
monday.setApiVersion("2024-10");

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [allCountries, setAllCountries] = useState([]);
  const [boardId, setBoardId] = useState("");
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([]);
  const [HasSearched, setHasSearched] = useState(false);

  const fetchCountries = () => {
    monday.get("context").then((res) => {
      setBoardId(JSON.stringify(res.data.boardId));
    });

    const query = `
      query {
        boards(ids: ${boardId}) {
          page: 
          items_page (limit: 300) {
            items {
              id
              name
              column_values {
                id
                text
              }
            }
          }
        }
      }
    `;

    monday.api(query).then((res) => {
      setAllCountries(res.data.boards[0].page.items);
    });
  };

  fetchCountries();

  function transformCountry(item: {
    name: string;
    column_values: { id: string; text: string }[];
  }): Country {
    const columnMap = Object.fromEntries(
      item.column_values.map(({ id, text }) => [id, text])
    );

    return {
      id: columnMap["iso2"] ?? "",
      name: item.name,
      region: columnMap["region"] ?? "",
      subregion: columnMap["subregion"] ?? "",
      capital: columnMap["capital"] ?? "",
      location: columnMap["location"] ?? "",
      international_country_code: columnMap["iso3"] ?? "",
      country_code: columnMap["iso2"] ?? "",
      url: columnMap["tld"] ?? "",
      phone_code: columnMap["phone_code"] ?? "",
      currency: columnMap["currency"] ?? "",
      currency_name: columnMap["currency_name"] ?? "",
      timezones: columnMap["timezones"] ?? "",
      latitude: columnMap["latitude"] ?? "",
      longitude: columnMap["longitude"] ?? "",
      population: columnMap["numbers"] ?? "",
      area: columnMap["numbers6"] ?? "",
      density: columnMap["numbers2"] ?? "",
      net_migration: columnMap["numbers0"] ?? "",
      gdp_per_capita: columnMap["numbers7"] ?? "",
      birthrate: columnMap["numbers9"] ?? "",
      deathrate: columnMap["numbers8"] ?? "",
    };
  }

  const searchCountry = () => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      // Optional: clear results or prevent searching
      setFilteredCountries([]);
      setHasSearched(false);
      return;
    }

    const filtered = allCountries.filter((item) => {
      const nameMatch = item.name.toLowerCase().includes(query);

      const columnMatch = item.column_values.some((col) =>
        (col.text || "").toLowerCase().includes(query)
      );

      return nameMatch || columnMatch;
    });

    const transformed = filtered.map(transformCountry);
    setHasSearched(true);
    setFilteredCountries(transformed);
  };

  const handleCountryClick = async (country: Country) => {
    setSelectedCountry(country);
    // Simulate API call delay
    setTimeout(() => {
      setIsModalOpen(true);
    }, 300);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCountry(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/30">
      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by country, capital, region, currency..."
            searchCountry={searchCountry}
          />
        </div>
        {/* Search Results */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">
              {HasSearched
                ? `Search Results (${filteredCountries.length})`
                : ``}
            </h2>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-sm text-primary hover:text-primary-hover transition-colors"
              >
                Clear search
              </button>
            )}
          </div>

          {filteredCountries.length == 0 && HasSearched ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold mb-2">No countries found</h3>
              <p className="text-muted-foreground">
                Try searching for a different country, capital, or region
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCountries.map((country) => (
                <CountryCard
                  key={country.id}
                  country={country}
                  onClick={() => handleCountryClick(country)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Modal */}
        <CountryModal
          country={selectedCountry}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </div>
  );
};

export default Index;
