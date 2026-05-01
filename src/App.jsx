import React, { useState } from "react";

const App = () => {
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);

  const myFun = async () => {
    const fetchFData = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`,
    );
    const myData = await fetchFData.json();
    setData(myData.meals);
    console.log(myData.meals);
  };

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-4xl text-center font-semibold">FOOD RECIPE APP</h1>
      <div className="my-10 w-[600px] mx-auto flex gap-2 items-center">
        <input
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-400 py-2 px-3 bg-white w-full rounded-lg text-lg"
          type="text"
          placeholder="search foods.."
        />
        <button
          onClick={myFun}
          className="py-2 px-4 text-lg rounded-lg cursor-pointer bg-rose-500 text-white"
        >
          Search
        </button>
      </div>
      <div className="grid grid-cols-4 gap-3 items-center overflow-hidden">
        {data.map((item, index) => (
          <div key={index} className="w-[320px] h-[400px] shadow-lg rounded-lg">
            <img
              src={item.strMealThumb}
              className="h-[85%] w-full object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              {item.strMeal}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
