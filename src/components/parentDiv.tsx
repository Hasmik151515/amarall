import React from "react";
import RegionFilter from "./RegionFilter";
import PriceFilter from "./PriceFilter";
import MaxPeople from "./MaxPeople";
import Overnight from "./Overnight";
import RoomCount from "./RoomCount";
// import Bathrooms from "./Bathrooms";
import PoolOptions from "./PoolOptions";
import Advantages from "./Advantages";
import OffersList, { Offer } from "./OffersList";

interface ParentDivProps {
  selectedRegion: string | null;
  setSelectedRegion: React.Dispatch<React.SetStateAction<string | null>>;
  searchResults?: Offer[];
  maxPeopleCount: number;
  setFilteredCount: React.Dispatch<React.SetStateAction<number>>;
  setHideBestOffers: React.Dispatch<React.SetStateAction<boolean>>; // ✅ new prop
}

const ParentDiv: React.FC<ParentDivProps> = ({
  selectedRegion,
  setSelectedRegion,
  searchResults,
  maxPeopleCount,
  setFilteredCount,
  setHideBestOffers,
}) => {
  return (
    <div className="flex gap-5">
      <div className="h-[1600px] border border-gray-200 relative left-[100px] top-[30px] rounded-[20px] p-5 flex flex-col gap-5">
        <RegionFilter
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
        />
        <Overnight setHideBestOffers={setHideBestOffers} />
        <RoomCount />
        {/* <Bathrooms /> */}
        <PoolOptions setHideBestOffers={setHideBestOffers} />
        <Advantages />
      </div>

      <div className="flex-1 relative left-[150px] top-[120px]">
        <OffersList selectedRegion={selectedRegion} searchResults={searchResults} />
      </div>
    </div>
  );
};

export default ParentDiv;
