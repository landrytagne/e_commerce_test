import React, { useContext, useState, useRef } from "react";
import { images } from "../../Autres/data";
import { Link, NavLink } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import { IoSunnyOutline, IoMoonOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { CartContext } from "../../contexts/CartContext";

const Navbar = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);
  const [showCart, setShowCart] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const closeTimer = useRef(null);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleCartHover = () => {
    clearTimeout(closeTimer.current);
    setShowCart(true);
  };

  const handleCartLeave = () => {
    closeTimer.current = setTimeout(() => {
      setShowCart(false);
    }, 500); // 500ms delay before closing
  };

  const keepCartOpen = () => {
    clearTimeout(closeTimer.current);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { name: "Home", path: "/Home" },
    { name: "Product", path: "/Product" },
    { name: "Checkout", path: "/Checkout" },
  ];

  return (
    <div
      className={`flex items-center justify-between p-4 px-10 navbar ${
        darkMode
          ? "dark:bg-gray-700 dark:text-white dark:shadow-whte duration-300"
          : "bg-white text-gray-800 duration-300 shadow-md"
      }`}
    >
      <div className="nav-logo">
        <Link to="/">
          <img src={images.image1} alt="Logo" className="w-60" />
        </Link>
      </div>
      <div className="nav-links flex gap-[12rem] font-sans text-xm justify-center items-center">
        <div className="relative flex items-center justify-center gap-4 first">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `relative px-4 py-2.5 font-medium text-[15px] tracking-wide ${
                  isActive
                    ? "text-blue-600 dark:text-blue-400 font-semibold"
                    : "text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400"
                } transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <div
            className="relative"
            onMouseEnter={handleCartHover}
            onMouseLeave={handleCartLeave}
          >
            <FaCartShopping className="text-2xl cursor-pointer hover:scale-110 dark:text-white" />
            {totalItems > 0 && (
              <span className="absolute flex items-center justify-center w-5 h-5 text-xs text-white bg-red-500 rounded-full -top-2 -right-2">
                {totalItems}
              </span>
            )}
            {showCart && (
              <div
                className="absolute flex flex-col w-[350px] max-h-[300px] overflow-y-auto bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-[10px] ml-[-15rem] top-10 shadow-lg z-50 p-4"
                onMouseEnter={keepCartOpen}
                onMouseLeave={handleCartLeave}
              >
                {cartItems.length > 0 ? (
                  <>
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between py-2 border-b dark:border-gray-600"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="object-cover w-16 h-16 rounded"
                        />
                        <div className="flex flex-col justify-center flex-1 ml-2">
                          <Link to={`/product/${item.id}`}>
                            <h3 className="text-sm font-bold hover:text-blue-500 dark:hover:text-blue-400 dark:text-white">
                              {item.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-blue-500 dark:text-blue-400">
                            {item.quantity} x ${item.price}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-lg text-red-500 dark:text-red-400"
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                    <div className="flex items-center justify-around gap-2 mt-4">
                      <Link
                        to="/product"
                        className="flex-1 py-2 text-sm text-center bg-gray-100 rounded-md dark:bg-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-500"
                      >
                        View Cart
                      </Link>
                      <Link
                        to="/checkout"
                        className="flex-1 py-2 text-sm text-center text-white bg-blue-500 rounded-md hover:bg-blue-600"
                      >
                        Checkout
                      </Link>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-center dark:text-white">
                    Your cart is empty!
                  </p>
                )}
              </div>
            )}
          </div>

          <FaRegHeart className="text-2xl hover:scale-110 dark:text-white" />
        </div>
        <div className="flex items-center justify-center gap-8 second">
          {darkMode ? (
            <IoSunnyOutline
              className="text-2xl cursor-pointer hover:scale-110 hover:text-blue-500 dark:hover:text-blue-400"
              onClick={toggleDarkMode}
            />
          ) : (
            <IoMoonOutline
              className="text-2xl cursor-pointer hover:scale-110 hover:text-blue-500"
              onClick={toggleDarkMode}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
