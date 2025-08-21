import AsyncStorage from '@react-native-async-storage/async-storage';
/**
 * A utility class for managing application settings related to disclaimer acceptance, etc.
 * Provides methods to check and set the disclaimer acceptance status using AsyncStorage.
 */
export class AppSettings {
  static DISCLAIMER_ACCEPTED = 'disclaimerAccepted';
  static THEME_MODE = 'themeMode';
  /**
   * Checks if the disclaimer has been accepted by the user.
   *
   * @returns {Promise<boolean>} A promise that resolves to true if the disclaimer is accepted, otherwise false.
   */
  static async isDisclaimerAccepted(): Promise<boolean> {
    return Boolean(await AsyncStorage.getItem(AppSettings.DISCLAIMER_ACCEPTED));
  }
  /**
   * Sets the disclaimer acceptance status in AsyncStorage.
   *
   * @param {string} accepted - The acceptance status to be stored.
   * @returns {Promise<void>} A promise that resolves when the status is stored.
   */
  static async setDisclaimerAccepted(accepted: string): Promise<void> {
    await AsyncStorage.setItem(AppSettings.DISCLAIMER_ACCEPTED, accepted);
  }
  static async setThemeMode(theme: string) {
    await AsyncStorage.setItem(AppSettings.THEME_MODE, theme);
  }
  static async getThemeMode() {
    return await AsyncStorage.getItem(AppSettings.THEME_MODE);
  }
  static async clearSettings() {
    await AsyncStorage.removeItem(AppSettings.DISCLAIMER_ACCEPTED);
    await AsyncStorage.removeItem(AppSettings.THEME_MODE);
  }
}
