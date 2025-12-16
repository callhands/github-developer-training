class Wishlist {
  constructor(userId) {
    this.userId = userId;
    this.items = [];
  }
  
  addToWishlist(product) {
    this.items.push({
      id: product.id,
      name: product.name,
      addedAt: new Date()
    });
  }
  
  removeFromWishlist(productId) {
    this.items = this.items.filter(item => item.id !== productId);
  }
  
  getWishlist() {
    return this.items;
  }
}

module.exports = Wishlist;
