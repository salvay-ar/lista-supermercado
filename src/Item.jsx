function Item({ producto, comprar, eliminar }) {
  return (
    <div className="Productos">

      <div className="info">
        <span>{producto.nombre}</span>
        <span>${producto.precio}</span>
        <span className="Categoria">{producto.categoria}</span>
      </div>
      
      <div className="acciones">
        {producto.comprado === false && (
          <button className="Comprar" onClick={(e) => comprar(e, producto.id)}>
            Comprado
          </button>
        )}
        <button onClick={(e) => eliminar(e, producto.id)}>Eliminar</button>
      </div>
    </div>
  );
}

export default Item;
