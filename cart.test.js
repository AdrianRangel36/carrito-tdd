const ShoppingCart = require('./cart');

describe('ShoppingCart', () => {
  
  test('Debe inicializarse sin items', () => {
    const cart = new ShoppingCart();
    expect(cart.getItems().length).toBe(0);
  });

  // test('Debe calcular el total al agregar productos', () => {
  //   const cart = new ShoppingCart();
  //   cart.addItem({ name: 'Manzana', price: 10, quantity: 2 }); // Subtotal: 20
  //   cart.addItem({ name: 'Pera', price: 15, quantity: 1 });    // Subtotal: 15
    
  //   expect(cart.getTotal()).toBe(35);
  // });

  // test('Debe sumar la cantidad si el producto ya existe', () => {
  //   const cart = new ShoppingCart();
  //   cart.addItem({ name: 'Manzana', price: 10, quantity: 2 });
  //   cart.addItem({ name: 'Manzana', price: 10, quantity: 3 });
    
  //   const items = cart.getItems();
  //   expect(items.length).toBe(1); // No debe crear un nuevo registro
  //   expect(items[0].quantity).toBe(5); // La cantidad debe haberse sumado
  //   expect(cart.getTotal()).toBe(50); // El total debe ser correcto (10 * 5)
  // });

  // test('Debe lanzar un error si el precio o cantidad son inválidos', () => {
  //   const cart = new ShoppingCart();
    
  //   expect(() => {
  //     cart.addItem({ name: 'Laptop', price: -500, quantity: 1 });
  //   }).toThrow('El precio y la cantidad deben ser mayores a cero');
    
  //   expect(() => {
  //     cart.addItem({ name: 'Mouse', price: 20, quantity: 0 });
  //   }).toThrow('El precio y la cantidad deben ser mayores a cero');
  // });

});