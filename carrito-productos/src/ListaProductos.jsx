import { Component } from 'react'
import Producto from './Producto'

// Componente padre: tiene el arreglo de productos y el estado del carrito.
class ListaProductos extends Component {
  constructor(props) {
    super(props)
    // Arreglo de productos disponibles
    this.productos = [
      { id: 1, nombre: 'Laptop', precio: 899.99 },
      { id: 2, nombre: 'Mouse', precio: 19.5 },
      { id: 3, nombre: 'Teclado', precio: 45 },
      { id: 4, nombre: 'Monitor', precio: 210.75 },
      { id: 5, nombre: 'Audífonos', precio: 59.9 },
    ]
    // Estado del carrito: productos agregados hasta ahora
    this.state = { carrito: [] }
  }

  // Callback que recibe el hijo (onAgregar): agrega el producto al carrito con setState
  agregarAlCarrito = (producto) => {
    this.setState((estado) => ({ carrito: [...estado.carrito, producto] }))
  }

  render() {
    const { carrito } = this.state

    return (
      <div className="contenedor">
        <h1>Lista de productos</h1>
        <ul className="lista">
          {this.productos.map((p) => (
            <Producto key={p.id} producto={p} onAgregar={this.agregarAlCarrito} />
          ))}
        </ul>

        <h2>Carrito ({carrito.length})</h2>
        {carrito.length === 0 ? (
          <p>El carrito está vacío.</p>
        ) : (
          <ul className="lista">
            {carrito.map((p, i) => (
              <li key={`${p.id}-${i}`} className="producto">
                <span className="producto-nombre">{p.nombre}</span>
                <span className="producto-precio">${p.precio.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default ListaProductos
