import React, { useState, useEffect } from "react";
import { items } from "../data/search";

interface MaxPeopleProps {
  peopleCount: number;
  setPeopleCount: React.Dispatch<React.SetStateAction<number>>;
  setFilteredCount: React.Dispatch<React.SetStateAction<number>>;
}

const MaxPeople: React.FC<MaxPeopleProps> = ({
  peopleCount,
  setPeopleCount,
  setFilteredCount
}) => {
  const [displayItems, setDisplayItems] = useState(items);

  const handleMinus = () => {
    if (peopleCount > 0) setPeopleCount(prev => prev - 1);
  };

  const handlePlus = () => {
    setPeopleCount(prev => prev + 1);
  };

  useEffect(() => {
    // Ֆիլտր անել items-ը ըստ people <= peopleCount
    const filtered = items.filter(item => item.people <= peopleCount);
    filtered.sort((a, b) => b.people - a.people); // մեծից փոքր
    setDisplayItems(filtered);
    setFilteredCount(filtered.length);
  }, [peopleCount, setFilteredCount]);

  return (
    <div>
      <p className="text-lg font-medium mb-2">Max people count</p>
      <div className="flex items-center gap-2 mb-4">
        <button
          className="h-10 w-10 bg-gray-200 rounded-full flex justify-center items-center font-medium cursor-pointer"
          onClick={handleMinus}
        >
          -
        </button>
        <input
          className="w-16 p-2 text-center border border-gray-200 rounded-md"
          type="number"
          value={peopleCount}
          readOnly
        />
        <button
          className="h-10 w-10 bg-gray-200 rounded-full flex justify-center items-center font-medium cursor-pointer"
          onClick={handlePlus}
        >
          +
        </button>
      </div>
      < div className="relative w-full max-w-md p-4 border rounded-lg shadow-md bg-white" >



        {/* Display houses */}
        <div className="space-y-4 max-h-64 overflow-y-auto border-lime-900">
          {displayItems.length > 0 ? (
            displayItems.map(item => (
              <div key={item.id} className="relative p-2 border  rounded-md flex flex-col items-start">
                <img
                  className="h-[250px] w-full rounded-[10px] object-cover"
                  src={item.image}
                  alt={item.location}
                />

                {/* Favorites Heart (Placeholder, կարող ես անիմացիա ավելացնել) */}
                < i
                  className={`fa-regular fa-heart absolute top-2 right-2 cursor-pointer text-2xl`}
                ></i>

                {/* Տվյալների տեքստերը */}
                <div className="absolute top-[260px] left-2 flex items-center gap-2">
                  <span className="font-medium">{item.location}</span>
                  <span className="font-medium ml-4">{item.people} people</span>
                </div>

                {item.hasGazar && (
                  <span className="absolute top-[250px] right-[10px] font-medium bg-yellow-200 px-2 rounded">
                    Gazaruyn
                  </span>
                )}

                <span className={item.class}>{item.price}</span>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No houses found</p>
          )}
        </div >
      </div >
    </div >
  );
};

export default MaxPeople;
