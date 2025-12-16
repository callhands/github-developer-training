class ShoppingCart {
  constructor() {
    this.items = [];
  }
  
  addItem(item) {
    this.items.push(item);
  }
}

module.exports = ShoppingCart;

  removeItem(itemId) {
    this.items = this.items.filter(item => item.id !== itemId);
  }
