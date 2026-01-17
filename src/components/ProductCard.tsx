import { useState } from "react";

interface productType {
  id: number;
  name: string;
  price: number;
  image: string;
};
const ProductCard = ({ name, price, image }: productType) => {
  const [ imageLoaded, setImageLoaded] = useState(false);
  const handledImageLoad = () => {
    setImageLoaded(true);
  }

  return (
    <div className="shadow-lg bg-white p-4 rounded-lg">
      <div className="relative w-full h-48">
        {!imageLoaded && (
          <div className="animate-pulse absolute inset-0 rounded-md bg-blue-300"></div>
        )}
      <img src={image} alt={name} className={`h-full w-full rounded-md object-contain
      transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
      onLoad={handledImageLoad}
      />
      </div>
      <div className="flex justify-between mt-2">
        <div>
          <h3 className="text-lg font-bold ">{name}</h3>
          <p className="text-gray-800">${price}</p>
        </div>
        <button className="rounded-md bg-gray-600 px-4 py-2 text-white hover:bg-sky-600">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;
