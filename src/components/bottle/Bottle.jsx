// {
//     "id": "96239c09-8b1c-4c81-99f9-f43e7613eab3",
//     "category": "Bottle",
//     "name": "Squad Glass Bottle 720 ML",
//     "seller": "Addidas",
//     "price": 39,
//     "stock": 20,
//     "ratings": 3,
//     "ratingsCount": 1,
//     "img": "https://assets.adidas.com/images/h_840,f_auto,q_auto:sensitive,fl_lossy,c_fill,g_auto/77ad16764abf4e828560ad44001cd640_9366/Squad_Glass_Bottle_720_ML_Black_FZ7115_01_standard.jpg",
//     "shipping": 5,
//     "quantity": 0
// }

import "./Bottle.css";

const Bottle = ({ bottle, handleAddToCart }) => {
  return (
    <div className="card">
      <img src={bottle.img}></img>
      <h4>{bottle.name}</h4>
      <p>Ratting: {bottle.ratings}</p>
      <p>Brand: {bottle.seller}</p>
      <button onClick={() => handleAddToCart(bottle)}>Buy Now</button>
    </div>
  );
};

export default Bottle;
