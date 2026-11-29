// Formulario con validaciones (simple-react-validator) que guarda los datos en Firestore.
import { useRef, useState } from 'react'
import SimpleReactValidator from 'simple-react-validator'
import 'simple-react-validator/dist/locale/es'
import { collection, addDoc } from 'firebase/firestore'
import { db, auth } from './firebase'

const vacio = { nombre: '', correo: '', edad: '', mensaje: '' }

function Formulario() {
  const [datos, setDatos] = useState(vacio) // valores de los campos
  const [estado, setEstado] = useState({ tipo: '', texto: '' }) // mensaje de resultado
  const [, forzarRender] = useState(0) // el validador lo usa para volver a dibujar el componente

  // Configuración de la librería de validaciones, con los mensajes en español.
  const validador = useRef(
    new SimpleReactValidator({
      locale: 'es',
      messages: {
        required: 'El campo :attribute es obligatorio.',
        email: 'Ingresa un correo válido.',
        min: 'El campo :attribute debe tener al menos :min caracteres.',
        numeric: 'El campo :attribute debe ser numérico.',
      },
      autoForceUpdate: { forceUpdate: () => forzarRender((n) => n + 1) },
    })
  )

  // Actualiza el campo que cambió, usando el atributo name del input.
  const manejarCambio = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

  // Rechaza la promesa si no responde a tiempo. Firestore no da error cuando no puede conectarse.
  const conTiempo = (promesa, mensaje) =>
    Promise.race([
      promesa,
      new Promise((_, rechazar) => setTimeout(() => rechazar(new Error(mensaje)), 15000)),
    ])

  const manejarEnvio = async (e) => {
    e.preventDefault()

    // Si hay campos inválidos, muestra los mensajes y no guarda.
    if (!validador.current.allValid()) {
      validador.current.showMessages()
      forzarRender((n) => n + 1)
      return
    }

    setEstado({ tipo: 'info', texto: 'Guardando...' })
    try {
      // Guarda el documento en la colección "formularios" junto con el id del usuario.
      await conTiempo(
        addDoc(collection(db, 'formularios'), { ...datos, uid: auth.currentUser.uid }),
        'Firestore no responde. Revisa la base de datos y sus reglas.'
      )
      setEstado({ tipo: 'success', texto: 'Datos guardados correctamente.' })
      setDatos(vacio)
      validador.current.hideMessages()
    } catch (error) {
      setEstado({ tipo: 'danger', texto: 'Error al guardar: ' + error.message })
    }
  }

  // Muestra el mensaje de error de un campo (si existe) con el estilo de Bootstrap.
  const error = (campo, valor, reglas) => {
    const mensaje = validador.current.message(campo, valor, reglas)
    return mensaje ? <div className="text-danger small mt-1">{mensaje.props.children}</div> : null
  }

  return (
    <div className="container py-4" style={{ maxWidth: 520 }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h1 className="h4 mb-3">Formulario</h1>
          <form onSubmit={manejarEnvio} noValidate>
            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input name="nombre" className="form-control" value={datos.nombre} onChange={manejarCambio} />
              {error('nombre', datos.nombre, 'required|min:3')}
            </div>
            <div className="mb-3">
              <label className="form-label">Correo</label>
              <input name="correo" className="form-control" value={datos.correo} onChange={manejarCambio} />
              {error('correo', datos.correo, 'required|email')}
            </div>
            <div className="mb-3">
              <label className="form-label">Edad</label>
              <input name="edad" className="form-control" value={datos.edad} onChange={manejarCambio} />
              {error('edad', datos.edad, 'required|numeric')}
            </div>
            <div className="mb-3">
              <label className="form-label">Mensaje</label>
              <textarea name="mensaje" className="form-control" rows="3" value={datos.mensaje} onChange={manejarCambio} />
              {error('mensaje', datos.mensaje, 'required|min:5')}
            </div>
            <button type="submit" className="btn btn-primary w-100">Guardar</button>
          </form>
          {estado.texto && <div className={`alert alert-${estado.tipo} mt-3 mb-0 py-2`}>{estado.texto}</div>}
        </div>
      </div>
    </div>
  )
}

export default Formulario
