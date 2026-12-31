import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyAMHFQFRV9AbAjpztSQVfFq8MvGxNFe1y4',
  authDomain: 'rudra-byte-iot.firebaseapp.com',
  projectId: 'rudra-byte-iot',
  storageBucket: 'rudra-byte-iot.firebasestorage.app',
  messagingSenderId: '876370468794',
  appId: '1:876370468794:web:31c5c6ee91275944f10783'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();