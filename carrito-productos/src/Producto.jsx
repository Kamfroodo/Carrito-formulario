import { Component } from 'react'

// Componente hijo: recibe los datos por props y avisa al padre con el callback onAgregar.
class Producto extends Component {
  render() {
    const { producto, onAgregar } = this.props
    return (
      <li className="producto">
        <span className="producto-nombre">{producto.nombre}</span>
        <span className="producto-precio">${producto.precio.toFixed(2)}</span>
        <button onClick={() => onAgregar(producto)}>Agregar</button>
      </li>
    )
  }
}

export default Producto
