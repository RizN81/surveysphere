import Toast from 'react-native-toast-message';

type ToastType = 'success' | 'error' | 'info';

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
