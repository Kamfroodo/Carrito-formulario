// Componente raíz: controla la sesión y la navegación entre Formulario y Carrito.
import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from './firebase'
import Login from './Login'
import Formulario from './Formulario'
import ListaProductos from './ListaProductos'

function App() {
  const [usuario, setUsuario] = useState(null) // usuario con sesión iniciada (o null)
  const [cargando, setCargando] = useState(true) // true mientras Firebase revisa la sesión
  const [vista, setVista] = useState('formulario') // pantalla visible: 'formulario' | 'carrito'

  // Se suscribe a los cambios de sesión y se desuscribe al desmontar el componente.
  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUsuario(u)
      setCargando(false)
    })
  }, [])

  if (cargando) return <div className="container py-5">Cargando...</div>
  if (!usuario) return <Login />

  // Botón de la barra de navegación: resaltado si es la pantalla actual.
  const claseBoton = (nombre) => `btn ${vista === nombre ? 'btn-light' : 'btn-outline-light'}`

  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container flex-wrap gap-2">
          <div className="btn-group btn-group-sm">
            <button className={claseBoton('formulario')} onClick={() => setVista('formulario')}>
              Formulario
            </button>
            <button className={claseBoton('carrito')} onClick={() => setVista('carrito')}>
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
