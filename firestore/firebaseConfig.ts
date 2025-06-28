import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyD9yrFJlADxClywE_AFTYN6VHTnb4hsOJE',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'surveysphere-f51a0',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

const app = initializeApp(firebaseConfig);
export default app;
