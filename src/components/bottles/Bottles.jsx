import { use, useEffect, useState } from "react";
import Bottle from "../bottle/Bottle";
import { addToStoredCart, getStoredCart } from "../uilities/localStorege";
import "./Bottles.css";

const Bottles = ({ waterBottlesLoaded }) => {
  const bottles = use(waterBottlesLoaded);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCardtIds = getStoredCart();
    console.log(storedCardtIds);

    const storedCart = [];

    for (const id of storedCardtIds) {
      console.log(id);
      const cartBottle = bottles.find((bottle) => bottle.id === id);
      if (cartBottle) {
        storedCart.push(cartBottle);
      }
    }
    console.log("store cart", storedCart);

    setCart(storedCart);
  }, [bottles]);

  const handleAddToCart = (bottle) => {
    const newBottle = [...cart, bottle];
    setCart(newBottle);
    addToStoredCart(bottle.id);
    console.log(newBottle);
  };
  return (
    <div>
      <p>bottle: {bottles.length}</p>
      <h1>cart {cart.length}</h1>
      <div className="bottles-conainter">
        {bottles.map((bottle) => (
          <Bottle
            handleAddToCart={handleAddToCart}
            key={bottle.id}
            bottle={bottle}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
