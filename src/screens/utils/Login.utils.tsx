import { AppSettings } from '../../utility/AppSettings';

export class LoginUtils {
  static checkDisclaimerAccepted = async () => {
    const accepted = Boolean(await AppSettings.isDisclaimerAccepted());
    return accepted;
  };

  static handleDisclaimerAccept = async (isDisclaimerAccepted: string) => {
    await AppSettings.setDisclaimerAccepted(isDisclaimerAccepted);
  };
  static handleLogin = async () => {};
  static handleGoogleLogin = async () => {};
  static handleFacebbokLogin = async () => {};
}
