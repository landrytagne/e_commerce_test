import React, { useState, useContext } from "react";
import { images } from "../../Autres/data";
import { FiShoppingCart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { CartContext } from "../../contexts/CartContext";

const Cart = ({ imagination, character }) => {
  const [liked, setLiked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    const product = {
      id: 1, // Met un id unique si tu as plusieurs produits
      name: "Chrome Watch",
      price: 399,
      image: images.image2,
    };
    addToCart(product);
  };

  return (
    <div
      className="relative flex flex-col rounded-[40px] p-4 w-[300px] h-[380px] group overflow-hidden 
 transition-all duration-300
 bg-white dark:bg-gray-900
 shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_30px_rgba(255,255,255,0.1)] 
 hover:shadow-[0_15px_40px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_15px_40px_rgba(255,255,255,0.15)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="image">
        <img
          src={hovered ? imagination : character}
          alt="Product"
          className="w-[200px] h-[200px] object-cover transition-all duration-500"
        />
      </div>
      <div className="my-2 elements">
        <Link to={"/product"}>
          <h3 className="font-bold text-[22px] hover:text-blue-500">
            Chrome Watch
          </h3>
        </Link>
        <Link to={"/product"}>
          <span className="text-2xl text-yellow-500">★ ★ ★ ☆</span>
        </Link>
        <Link to={"/product"}>
          <p className="text-xl font-bold">
            <span className="text-blue-500">$</span>399
          </p>
        </Link>
      </div>
      <div
        onClick={handleAddToCart}
        className="flex items-center justify-center gap-5 bg-blue-500 p-[10px] rounded-[40px] text-white absolute ml-12 mt-24 w-[180px] duration-500 hover:bg-[#022554] hidden group-hover:flex cursor-pointer"
      >
        <FiShoppingCart />
        <span>Add to cart</span>
      </div>
      <div className="absolute flex items-center justify-center hidden gap-5 duration-500 left-60 top-64 group-hover:flex">
        <div className="relative flex items-center gap-3 group/heart">
          <span className="w-32 px-2 py-2 text-sm text-white transition-all duration-500 -translate-y-1/2 bg-blue-500 opacity-0 absolute left-[-140px] top-1/2 group-hover/heart:opacity-100 rounded-3xl text-center">
            Browse wishlist
          </span>
          <button
            onClick={() => setLiked(!liked)}
            className="flex items-center justify-center p-2 duration-500 border rounded-full hover:bg-blue-500 hover:text-white hover:scale-110"
          >
            <FaHeart
              className={`text-xl duration-500 ${
                liked ? "text-red-500" : "text-gray-500"
              } group-hover/heart:text-white`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
