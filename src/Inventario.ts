class Producto {
  constructor(
    public id: number,
    public nombre: string,
    public precio: number,
    public stock: number
  ) {}
}
class Inventario {
  private productos: Producto[] = [];
  agregarProducto(producto: Producto): void {
    this.productos.push(producto);
  }
  buscarPorNombre(nombre: string): Producto | undefined {
    return this.productos.find(
      (p) => p.nombre.toLowerCase() === nombre.toLowerCase()
    );
  }
  listarTodos(): Producto[] {
    return this.productos;
  }
  valorTotalInventario(): number {
    return this.productos.reduce(
      (total, p) => total + p.precio * p.stock,
      0
    );
  }
}

const inventario = new Inventario();
inventario.agregarProducto(new Producto(1, "Cera", 8000, 15));
inventario.agregarProducto(new Producto(2, "Shampoo", 12000, 10));
console.log(inventario.valorTotalInventario());