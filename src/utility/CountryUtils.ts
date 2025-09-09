import type { ICity, ICountry, IState } from 'country-state-city';
import { City, Country, State } from 'country-state-city';

class CountryUtils {
  private static countryList: ICountry[] = [];
  private static statesByCountry: Record<string, IState[]> = {};
  private static citiesByState: Record<string, ICity[]> = {};
  /**
   * Loads and stores all countries. Should be called once (e.g., on app load).
   */
  static loadCountries(): void {
    this.countryList = Country.getAllCountries();
  }

  /**
   * Returns all loaded countries.
   */
  static getAllCountries(): ICountry[] {
    return this.countryList;
  }
  /**
   * Retrieves a list of country items formatted for selection components.
   * Each item contains a label with the country's name and a value with the country's ISO code.
   *
   * @returns {Array<{label: string, value: string}>} An array of objects representing countries.
   */
  static getCountriesItems() {
    return this.countryList.map(c => ({
      label: c.name,
      value: c.isoCode,
    }));
  }
  /**
   * Gets the country name from its ISO code.
   * @param code - ISO 2-letter country code (e.g., 'US')
   */
  static getCountryNameByCode(code: string): string | undefined {
    const country = this.countryList.find(c => c.isoCode === code);
    return country?.name;
  }

  /**
   * Gets the full country object by ISO code.
   * @param code - ISO 2-letter country code (e.g., 'US')
   */
  static getCountryByCode(code: string): ICountry | undefined {
    return this.countryList.find(c => c.isoCode === code);
  }

  /**
   * Loads all states for a given country and caches them.
   * @param countryCode - ISO code of the country (e.g., 'US')
   */
  static loadStatesForCountry(countryCode: string): void {
    if (!this.statesByCountry[countryCode]) {
      const states = State.getStatesOfCountry(countryCode);
      this.statesByCountry[countryCode] = states;
    }
  }

  /**
   * Gets all loaded states for a specific country.
   */
  static getStatesByCountry(countryCode: string): IState[] {
    this.loadStatesForCountry(countryCode ?? '');
    return this.statesByCountry[countryCode] || [];
  }

  /**
   * Gets a state name by its code and country code.
   * @param stateCode - e.g., 'KA'
   * @param countryCode - e.g., 'IN'
   */
  static getStateNameByCode(
    stateCode: string,
    countryCode: string,
  ): string | undefined {
    const states = this.getStatesByCountry(countryCode);
    const state = states.find(s => s.isoCode === stateCode);
    return state?.name;
  }

  /**
   * Gets the full state object by code and country.
   */
  static getStateByCode(
    stateCode: string,
    countryCode: string,
  ): IState | undefined {
    const states = this.getStatesByCountry(countryCode);
    return states.find(s => s.isoCode === stateCode);
  }

  /**
   * Gets all cities for a specific state.
   */
  static getCitiesOfState(countryCode: string, stateCode: string): ICity[] {
    return City.getCitiesOfState(countryCode, stateCode);
  }
}

export default CountryUtils;
