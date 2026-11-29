import { Component } from 'react'

// Componente hijo: recibe los datos por props y avisa al padre con el callback onAgregar.
class Producto extends Component {
  render() {
    const { producto, onAgregar } = this.props
    return (
      <li className="list-group-item d-flex align-items-center gap-3">
        <span className="flex-fill">{producto.nombre}</span>
        <span className="text-muted">${producto.precio.toFixed(2)}</span>
        <button className="btn btn-primary btn-sm" onClick={() => onAgregar(producto)}>Agregar</button>
      </li>
    )
  }
}

export default Producto
