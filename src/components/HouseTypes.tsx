import React, { useState } from "react";
import { houseTypes } from "../data/houseTypes";
import { commonOffers, bestOffers } from "../data/offer";

const allOffers = [...commonOffers, ...bestOffers];

interface HouseType {
  label: string;
  image: string;
  className?: string;
}

const HouseTypes: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const handleClick = (label: string) => {
    setSelectedCategory(label === selectedCategory ? "" : label);
  };

  return (
    <div>
      {/* House Types */}
      <div className="absolute top-[210px] left-[450px] h-[90px] w-[1020px] border-t border-b border-[#E5E7EB] flex overflow-x-auto whitespace-nowrap gap-5">
        {houseTypes.map((type: HouseType, idx: number) => (
          <div
            key={idx}
            className={`items-center grid justify-center cursor-pointer p-1 rounded ${selectedCategory === type.label ? "bg-gray-200" : ""
              }`}
            onClick={() => handleClick(type.label)}
          >
            <img className={type.className} src={type.image} alt={type.label} />
            <p className="hau2 text-center">{type.label}</p>
          </div>
        ))}
      </div>

      {/* Offers */}
      <div className="mt-[350px] grid grid-cols-3 gap-6 p-4">
        {allOffers.map((offer) => {
          const isVisible =
            !selectedCategory || offer.category === selectedCategory;
          return (
            <div
              key={offer.id}
              className={`border rounded-lg shadow p-4 relative overflow-hidden cursor-pointer hover:bg-gray-100 transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
            >
              <h3 className="text-lg font-bold mb-2">{offer.location}</h3>
              <p className="text-sm mb-1">{offer.people} people</p>
              <p className="text-sm mb-2">{offer.price}</p>
              {offer.hasGazar && (
                <p className="text-sm text-green-600 font-semibold">Has Gazar</p>
              )}
              <div className="flex gap-2 mt-3 overflow-x-auto">
                {offer.image.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={offer.location}
                    className="w-20 h-20 object-cover rounded"
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Reset Button */}
      {selectedCategory && (
        <button
          onClick={() => setSelectedCategory("")}
          className="mt-4 px-4 py-2 bg-gray-300 rounded"
        >
          Show All
        </button>
      )}
    </div>
  );
};

export default HouseTypes;
