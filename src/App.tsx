import { FormEvent, ReactElement, useEffect, useState } from "react";
import "./App.css";
import HolidayForm from "./components/HolidayForm";
import HolidayList from "./components/HolidayList";
import { Holiday } from "./types/Holiday";

interface Country {
  code: string;
  name: string;
}

const COUNTRIES_API = "https://holiday-tracker-backend.labs.crio.do/countries";
const HOLIDAYS_API = "https://holiday-tracker-backend.labs.crio.do/holidays";

function App(): ReactElement {
  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedCountryName, setSelectedCountryName] = useState<string>("");
  const [holidays, setHolidays] = useState<Holiday[]>([]);

  useEffect(() => {
    const fetchCountries = async (): Promise<void> => {
      const response = await fetch(COUNTRIES_API);
      const payload: unknown = await response.json();
      const data = parseCountries(payload);
      setCountries(data);

      if (data.length > 0) {
        setSelectedCountry(data[0].code);
        setSelectedCountryName(data[0].name);
      }
    };

    void fetchCountries();
  }, []);

  const handleCountryChange = (countryCode: string): void => {
    setSelectedCountry(countryCode);
    const country = countries.find((item) => item.code === countryCode);
    setSelectedCountryName(country ? country.name : "");
  };

  const handleSearch = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    if (!selectedCountry) {
      return;
    }

    const response = await fetch(`${HOLIDAYS_API}?country=${selectedCountry}`);
    const data: Holiday[] = (await response.json()) as Holiday[];
    setHolidays(data);
  };

  return (
    <main className="app-shell">
      <section className="app-panel">
        <header className="page-header">
          <div>
            <h1>Public Holidays</h1>
            <p>{selectedCountryName || "Select a country to view the holiday list."}</p>
          </div>
        </header>
        <HolidayForm
          countries={countries}
          selectedCountry={selectedCountry}
          onCountryChange={handleCountryChange}
          onSearch={handleSearch}
        />
        <HolidayList holidays={holidays} />
      </section>
    </main>
  );
}

function parseCountries(payload: unknown): Country[] {
  if (!Array.isArray(payload)) {
    return [];
  }

  return payload
    .map((item: unknown) => {
      if (typeof item === "string") {
        return {
          code: item,
          name: formatCountryName(item),
        };
      }

      if (typeof item !== "object" || item === null) {
        return null;
      }

      const countryRecord = item as Record<string, unknown>;
      const code = getStringValue(countryRecord, [
        "code",
        "Code",
        "country",
        "Country",
        "countryCode",
        "Country Code",
      ]);
      const name = getStringValue(countryRecord, ["name", "Name", "countryName"]);

      if (!code && !name) {
        return null;
      }

      const resolvedCode = code || name || "";
      const resolvedName = name || formatCountryName(resolvedCode);

      return {
        code: resolvedCode,
        name: resolvedName,
      };
    })
    .filter((country): country is Country => country !== null);
}

function getStringValue(
  record: Record<string, unknown>,
  keys: string[]
): string | null {
  for (const key of keys) {
    const value = record[key];

    if (typeof value === "string" && value.trim()) {
      return value;
    }
  }

  return null;
}

function formatCountryName(value: string): string {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default App;
