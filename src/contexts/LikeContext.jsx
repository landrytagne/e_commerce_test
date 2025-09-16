import { createContext, useState } from "react";

export const LikedContext = createContext();

export const LikedProvider = ({ children }) => {
  const [likedItems, setLikedItems] = useState([]);

  const toggleLike = (product) => {
    const isLiked = likedItems.find((item) => item.id === product.id);
    if (isLiked) {
      setLikedItems(likedItems.filter((item) => item.id !== product.id));
    } else {
      setLikedItems([...likedItems, product]);
    }
  };

  return (
    <LikedContext.Provider value={{ likedItems, toggleLike }}>
      {children}
    </LikedContext.Provider>
  );
};
