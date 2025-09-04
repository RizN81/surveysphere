import { getApps, initializeApp } from '@react-native-firebase/app';
import { getAuth } from '@react-native-firebase/auth';
import { getFirestore } from '@react-native-firebase/firestore';
const firebaseConfig = {
  clientId:
    '727921090579-5p043p6e8rdvmu1v5j7f198hdtp8du2r.apps.googleusercontent.com',
  apiKey: 'AIzaSyD9yrFJlADxClywE_AFTYN6VHTnb4hsOJE',
  projectId: 'surveysphere-f51a0',
  storageBucket: '',
  appId: '1:727921090579:android:5df89d42a9e692d00bdfe6',
  databaseURL: 'https://surveysphere-f51a0.firebaseio.com',
  messagingSenderId: '',
};
let FIREBASE_APP;
const init = async () => {
  if (!getApps().length) {
    FIREBASE_APP = await initializeApp(firebaseConfig);
  } else {
    FIREBASE_APP = getApps();
  }
};
init();
const db = getFirestore(FIREBASE_APP);
const auth = getAuth(FIREBASE_APP);

export { auth, db };
