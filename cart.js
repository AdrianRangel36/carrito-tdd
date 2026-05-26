class ShoppingCart {
  // constructor() {
  //   this.items = [];
  // }

  // getItems() {
  //   return this.items;
  // }

  // addItem(item) {
  //   // Regla 4: Validación de errores
  //   if (item.price <= 0 || item.quantity <= 0) {
  //     throw new Error("El precio y la cantidad deben ser mayores a cero");
  //   }

  //   // Regla 3: Agrupar productos repetidos
  //   const existingItem = this.items.find((i) => i.name === item.name);

  //   if (existingItem) {
  //     existingItem.quantity += item.quantity;
  //   } else {
  //     this.items.push(item); // Regla 2 básica
  //   }
  // }

  // getTotal() {
  //   // Regla 2 Refactorizada: Uso de .reduce()
  //   return this.items.reduce((total, item) => {
  //     return total + item.price * item.quantity;
  //   }, 0);
  // }
}

module.exports = ShoppingCart;
