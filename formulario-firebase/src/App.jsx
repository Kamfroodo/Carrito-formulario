import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from './firebase'
import Login from './Login'
import Formulario from './Formulario'
import ListaProductos from './ListaProductos'

function App() {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [vista, setVista] = useState('formulario')

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUsuario(u)
      setCargando(false)
    })
  }, [])

  if (cargando) return <div className="container py-5">Cargando...</div>
  if (!usuario) return <Login />

  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container flex-wrap gap-2">
          <div className="btn-group btn-group-sm">
            <button
              className={`btn ${vista === 'formulario' ? 'btn-light' : 'btn-outline-light'}`}
              onClick={() => setVista('formulario')}
            >
              Formulario
            </button>
            <button
              className={`btn ${vista === 'carrito' ? 'btn-light' : 'btn-outline-light'}`}
              onClick={() => setVista('carrito')}
            >
              Carrito
            </button>
          </div>
          <span className="navbar-text text-light small">{usuario.email}</span>
          <button className="btn btn-outline-light btn-sm" onClick={() => signOut(auth)}>Cerrar sesión</button>
        </div>
      </nav>
      {vista === 'formulario' ? <Formulario /> : <ListaProductos />}
    </>
  )
}

export default App
