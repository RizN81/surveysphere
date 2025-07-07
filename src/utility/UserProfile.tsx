import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../common/interfaces/User';
/**
 * The UserProfile class provides methods to manage user data in persistent storage.
 * It allows saving, retrieving, and clearing the current user, as well as checking
 * if a user is logged in. Utilizes AsyncStorage for data persistence.
 */
export class UserProfile {
  private static CURRENT_USER = 'ssp_currentUser';
  /**
   * Saves the current user to persistent storage.
   *
   * @param {User} currentUser - The user object to be saved.
   * @returns {Promise<void>} A promise that resolves when the user is saved.
   * @throws Will log an error if saving to storage fails.
   */
  static async saveUser(currentUser: User): Promise<void> {
    try {
      const jsonValue = JSON.stringify(currentUser);
      await AsyncStorage.setItem(UserProfile.CURRENT_USER, jsonValue);
    } catch (error) {
      console.error('Error saving user to storage:', error);
    }
  }
  /**
   * Retrieves the current user from persistent storage.
   *
   * @returns {Promise<User | null>} A promise that resolves to the user object if found, or null if not found.
   * @throws Will log an error if retrieving from storage fails.
   */
  static async getUser(): Promise<User | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(UserProfile.CURRENT_USER);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Error retrieving user from storage:', error);
      return null;
    }
  }
  /**
   * Clears the current user from persistent storage.
   *
   * @returns {Promise<void>} A promise that resolves when the user is removed.
   * @throws Will log an error if removing from storage fails.
   */
  static async clearUser(): Promise<void> {
    try {
      await AsyncStorage.removeItem(UserProfile.CURRENT_USER);
    } catch (error) {
      console.error('Error removing user from storage:', error);
    }
  }
  /**
   * Checks if a user is currently logged in.
   *
   * @returns {Promise<boolean>} A promise that resolves to true if a user is logged in, otherwise false.
   */
  static async isLoggedIn(): Promise<boolean> {
    const user = await this.getUser();
    return user !== null;
  }
}
