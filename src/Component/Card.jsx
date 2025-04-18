import React, { useContext, useEffect } from "react";
 import { useState } from "react";
import { Link} from "react-router-dom";
import { ProductContext } from "./Context.jsx";
import Loader from "./Loader.jsx";
import { useLocation } from "react-router-dom";
import axios from "./axios";
const Card = () => {
  const [products] = useContext(ProductContext);
  const { search } = useLocation();
    const [filterProducts , setFilterProducts] = useState(null);
 const category = decodeURIComponent(search).split("=")[1];
 search.split("=")[1];

   
 
const getProductCategory = async () =>{
  try{
    const { data } = await axios.get(`/products/category/${category}`);
   setFilterProducts(data);
    
  }
  
    catch(err){
      console.log(err)
    }
}
useEffect(() => {
  if (!products) return;

  if (!category || category === "undefined") {
    setFilterProducts(products);
  } else {
    getProductCategory();
  }
}, [category, products]);


        
  return products ? (
    <>
   
      { filterProducts && filterProducts.map((product, i) => (
        <Link
          key={i}
          to={`/detail/${product.id}`}
          className="group relative w-[20%] h-[40vh] p-4 bg-white rounded-2xl shadow-md border border-gray-300 
      transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-gray-400"
        >
          <div className="relative w-full h-[70%] overflow-hidden rounded-xl">
            <div
              className="w-full h-full bg-cover bg-top transition-transform duration-300 group-hover:scale-105"
              style={{
                backgroundImage: `url(${product.image})`,
              }}
            ></div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-lg font-medium text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
              {product.title.length > 20
                ? product.title.slice(0, 25) + "..."
                : product.title}
            </p>
          </div>
        </Link>
      ))}
    </>
  ) : <Loader/>;

};

export default Card;
