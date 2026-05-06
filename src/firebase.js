```javascript
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBN3wBigx3lDkgn389Voa33Z0xhNhJmYg8",
  authDomain: "vq-video-ai.firebaseapp.com",
  projectId: "vq-video-ai",
  storageBucket: "vq-video-ai.appspot.com",
  messagingSenderId: "122421646903",
  appId: "1:122421646903:web:3fe391d8f17543d3a991b2"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider =
  new GoogleAuthProvider();
```
