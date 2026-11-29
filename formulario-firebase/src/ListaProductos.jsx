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
      <div className="container py-4" style={{ maxWidth: 520 }}>
        <div className="card shadow-sm mb-3">
          <div className="card-body">
            <h1 className="h4 mb-3">Lista de productos</h1>
            <ul className="list-group">
              {this.productos.map((p) => (
                <Producto key={p.id} producto={p} onAgregar={this.agregarAlCarrito} />
              ))}
            </ul>
          </div>
        </div>

        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="h5 mb-3">Carrito ({carrito.length})</h2>
            {carrito.length === 0 ? (
              <p className="mb-0 text-muted">El carrito está vacío.</p>
            ) : (
              <ul className="list-group">
                {carrito.map((p, i) => (
                  <li key={`${p.id}-${i}`} className="list-group-item d-flex">
                    <span className="flex-fill">{p.nombre}</span>
                    <span className="text-muted">${p.precio.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default ListaProductos
