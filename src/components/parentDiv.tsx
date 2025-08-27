import React, { useState } from "react";
import RegionFilter from "./RegionFilter";
import PriceFilter from "./PriceFilter";
import MaxPeople from "./MaxPeople";
import Overnight from "./Overnight";
import RoomCount from "./RoomCount";
import Bathrooms from "./Bathrooms";
import PoolOptions from "./PoolOptions";
import Advantages from "./Advantages";
import OffersList from "./OffersList"; // Offersneri cucak@ filterov

const ParentDiv = () => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  return (
    <div className="flex gap-5 ">
      {/* Filters */}
      <div className="h-[1600px]  border border-gray-200 absolute left-[120px] top-[120px] rounded-[20px]">
        <RegionFilter
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
        />
        <PriceFilter />
        <MaxPeople />
        <Overnight />
        <RoomCount />
        <Bathrooms />
        <PoolOptions />
        <Advantages />
      </div>

      {/* Offers */}
      <div className="flex-1">
        < OffersList selectedRegion={selectedRegion} />
      </div >
    </div >
  );
};

export default ParentDiv;
