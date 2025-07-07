import Toast from 'react-native-toast-message';

type ToastType = 'success' | 'error' | 'info';
/**
 * A service class for displaying toast notifications using the react-native-toast-message library.
 *
 * Methods:
 * - show: Displays a toast message with specified type, text, and position.
 * - success: Displays a success toast message.
 * - error: Displays an error toast message.
 * - info: Displays an informational toast message.
 * - hide: Hides the currently displayed toast message.
 *
 * Parameters for show method:
 * - type: The type of toast message ('success', 'error', 'info').
 * - text1: The primary text to display in the toast.
 * - text2: Optional secondary text to display in the toast.
 * - position: The position of the toast on the screen ('top' or 'bottom'), default is 'top'.
 */
class ToastService {
  static show(
    type: ToastType,
    text1: string,
    text2?: string,
    position: 'top' | 'bottom' = 'top',
  ) {
    Toast.show({
      type,
      text1,
      text2,
      position,
      visibilityTime: 3000,
      autoHide: true,
      topOffset: 50,
      bottomOffset: 40,
    });
  }

  static success(text1: string, text2?: string) {
    this.show('success', text1, text2);
  }

  static error(text1: string, text2?: string) {
    this.show('error', text1, text2);
  }

  static info(text1: string, text2?: string) {
    this.show('info', text1, text2);
  }

  static hide() {
    Toast.hide();
  }
}

export default ToastService;
