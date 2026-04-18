import { ChangeEvent, FormEvent, ReactElement } from "react";

interface Country {
  code: string;
  name: string;
}

interface HolidayFormProps {
  countries: Country[];
  selectedCountry: string;
  onCountryChange: (countryCode: string) => void;
  onSearch: (event: FormEvent<HTMLFormElement>) => void | Promise<void>;
}

function HolidayForm({
  countries,
  selectedCountry,
  onCountryChange,
  onSearch,
}: HolidayFormProps): ReactElement {
  return (
    <form id="holiday-form" className="holiday-form" onSubmit={onSearch}>
      <select
        id="country-select"
        value={selectedCountry}
        onChange={(event: ChangeEvent<HTMLSelectElement>) =>
          onCountryChange(event.target.value)
        }
      >
        {countries.length === 0 ? (
          <option value="">Select Country</option>
        ) : null}
        {countries.map((country) => (
          <option key={country.code} value={country.code}>
            {country.name}
          </option>
        ))}
      </select>
      <button id="fetch-holidays" type="submit">
        Fetch Holidays
      </button>
    </form>
  );
}

export default HolidayForm;
