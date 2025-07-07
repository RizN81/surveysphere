import AsyncStorage from '@react-native-async-storage/async-storage';
export class AppSettings {
  static DISCLAIMER_ACCEPTED = 'disclaimerAccepted';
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
}
