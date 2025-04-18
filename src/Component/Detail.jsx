import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "./axios";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Loader from "./Loader";

const Detail = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);

  const getDetail = async () => {
    try {
      const { data } = await axios.get(`/products/${id}`);
      setData(data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getDetail();
  }, [id]);

  if (!data) {
    return (
      <Loader/>
    );
  }

  return (
    <>
      <Link
        to="/"
        className="text-xl font-semibold text-blue-600 hover:text-blue-800 hover: transition duration-100 ease-in-out transform hover:scale-105"
      >
        Home
      </Link>

      <div className="w-full h-min-h-screen flex flex-col items-center justify-start bg-gray-100">
        <div className="w-[60%] h-auto bg-white shadow-lg rounded-lg p-6 flex gap-8">
          <img
            className="w-1/2 max-h-[350px] h-auto rounded-lg object-fit-cover"
            src={data.image}
            alt="Product"
          />

          <div className="flex flex-col justify-center gap-4 w-1/2">
            <h1 className="text-2xl font-bold text-gray-800">
              Title: Amazing Product
            </h1>
            <h2 className="text-lg text-gray-600">Category: Electronics</h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              {data.description}
            </p>
            <h2 className="text-xl font-semibold text-green-600">
              Rs. {data.price}
            </h2>
            <div className="flex gap-8 mt-4 items-center justify-center">
              <button className=" w-24 px-4 py-2 bg-green-300 rounded-2xl  font-medium hover:bg-green-500 hover:shadow-lg ">
                Edit
              </button>
              <button className=" w-24  px-4 py-2 bg-red-400 rounded-2xl font-medium hover:bg-red-500 hover:shadow-lg ">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Detail;
