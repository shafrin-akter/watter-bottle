const cartFromLocalStorage = () => {
  const storedCardString = localStorage.getItem("cart");
  if (storedCardString) {
    const storedCard = JSON.parse(storedCardString);
    return storedCard;
  }
  return [];
};

const addToCartLocalStorage = (id) => {
  const cart = cartFromLocalStorage();
  const newCart = [...cart, id];
  // cart.push(id);

  saveCartToLocalStorage(newCart);
};

const saveCartToLocalStorage = (cart) => {
  const savaCartSringify = JSON.stringify(cart);
  localStorage.setItem("cart", savaCartSringify);
};

export {
  addToCartLocalStorage as addToStoredCart,
  cartFromLocalStorage as getStoredCart,
};
