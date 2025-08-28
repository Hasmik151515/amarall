import React, { useState } from "react";
import RegionFilter from "./RegionFilter";
import PriceFilter from "./PriceFilter";
import MaxPeople from "./MaxPeople";
import Overnight from "./Overnight";
import RoomCount from "./RoomCount";
import Bathrooms from "./Bathrooms";
import PoolOptions from "./PoolOptions";
import Advantages from "./Advantages";
import OffersList, { Offer } from "./OffersList";

interface ParentDivProps {
  selectedRegion: string | null;
  setSelectedRegion: React.Dispatch<React.SetStateAction<string | null>>;
  searchResults?: Offer[];
  maxPeopleCount: number; // MaxPeople-ի քանակը Home-ից փոխանցվելու համար
  setFilteredCount: React.Dispatch<React.SetStateAction<number>>; // filteredCount-ը Home-ին տալու համար
}

const ParentDiv: React.FC<ParentDivProps> = ({
  selectedRegion,
  setSelectedRegion,
  searchResults,
  maxPeopleCount,
  setFilteredCount
}) => {

  return (
    <div className="flex gap-5">
      {/* Sidebar */}
      <div className="h-[1600px] border border-gray-200 absolute left-[120px] top-[120px] rounded-[20px] p-5 flex flex-col gap-5">
        <RegionFilter selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion} />
        <PriceFilter />
        <MaxPeople
          peopleCount={maxPeopleCount}
          setPeopleCount={setFilteredCount} // MaxPeople փոխում է filteredCount-ը
          setFilteredCount={setFilteredCount}
        />
        <Overnight />
        <RoomCount />
        <Bathrooms />
        <PoolOptions />
        <Advantages />
      </div>

      {/* OffersList */}
      <div className="flex-1 relative left-[150px] top-[120px]">
        <OffersList selectedRegion={selectedRegion} searchResults={searchResults} />
      </div>
    </div>
  );
};

export default ParentDiv;
