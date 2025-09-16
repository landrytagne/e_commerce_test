import React from "react";
import Cart from "../components/ui/Cart";
import { images } from "../Autres/data";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-screen duration-300 bg-[#f6f6fc] dark:bg-gray-800">
      <div className="flex flex-col items-center justify-center w-full h-screen gap-5">
        <div className="flex flex-row gap-8">
          <Cart character={images.image2} imagination={images.image3} />
          <Cart character={images.image2} imagination={images.image3}/>
          <Cart character={images.image2} imagination={images.image3}/>
          <Cart character={images.image2} imagination={images.image3}/>
        </div>
        <div className="flex flex-row gap-8">
          <Cart character={images.image2} imagination={images.image3}/>
          <Cart character={images.image2} imagination={images.image3}/>
          <Cart character={images.image2} imagination={images.image3}/>
          <Cart character={images.image2} imagination={images.image3}/>
        </div>
      </div>
    </div>
  );
};

export default Home;
