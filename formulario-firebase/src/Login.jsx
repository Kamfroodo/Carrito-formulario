// Pantalla de acceso: registro e inicio de sesión con Firebase Auth (correo y contraseña).
import { useState } from 'react'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from './firebase'

function Login() {
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')

  // registro = true crea la cuenta; false inicia sesión.
  // Al tener éxito, App detecta el cambio de sesión y muestra el contenido.
  const entrar = async (registro) => {
    setError('')
    try {
      if (registro) await createUserWithEmailAndPassword(auth, correo, clave)
      else await signInWithEmailAndPassword(auth, correo, clave)
    } catch (e) {
      setError(e.code) // por ejemplo: auth/invalid-credential
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: 420 }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h1 className="h4 mb-3">Iniciar sesión</h1>
          <div className="mb-3">
            <label className="form-label">Correo</label>
            <input type="email" className="form-control" value={correo} onChange={(e) => setCorreo(e.target.value)} />
          </div>
          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input type="password" className="form-control" value={clave} onChange={(e) => setClave(e.target.value)} />
          </div>
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <div className="d-flex gap-2">
            <button className="btn btn-primary flex-fill" onClick={() => entrar(false)}>Entrar</button>
            <button className="btn btn-outline-secondary flex-fill" onClick={() => entrar(true)}>Registrarme</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
