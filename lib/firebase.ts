import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyXXXX",
  authDomain: "purewhite-web.firebaseapp.com",
  projectId: "purewhite-dev",
  appId: "1:123456:web:abcdef",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
