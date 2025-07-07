import AsyncStorage from '@react-native-async-storage/async-storage';
export class AppSettings {
  static DISCLAIMER_ACCEPTED = 'disclaimerAccepted';
  static async isDisclaimerAccepted(): Promise<boolean> {
    return Boolean(await AsyncStorage.getItem(AppSettings.DISCLAIMER_ACCEPTED));
  }

  static async setDisclaimerAccepted(accepted: string): Promise<void> {
    await AsyncStorage.setItem(AppSettings.DISCLAIMER_ACCEPTED, accepted);
  }
}
