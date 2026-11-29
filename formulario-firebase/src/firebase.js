import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyBnd6liIZPSKC0NyJnIPM5OFTiDfVoI6Y0',
  authDomain: 'carrito-productos-5e7a0.firebaseapp.com',
  projectId: 'carrito-productos-5e7a0',
  storageBucket: 'carrito-productos-5e7a0.firebasestorage.app',
  messagingSenderId: '122673703312',
  appId: '1:122673703312:web:2b3aab3bca111626e8ab15',
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)
