import React from "react";
import RegionFilter from "./RegionFilter";
import PriceFilter from "./PriceFilter";
import MaxPeople from "./MaxPeople";
import Overnight from "./Overnight";
import RoomCount from "./RoomCount";
import Bathrooms from "./Bathrooms";
import PoolOptions from "./PoolOptions";
import Advantages from "./Advantages";
import OffersList from "./OffersList";
import { Offer } from "./OffersList";

interface ParentDivProps {
  selectedRegion: string | null;
  setSelectedRegion: (name: string | null) => void;
  searchResults?: Offer[];
}

const ParentDiv: React.FC<ParentDivProps> = ({ selectedRegion, setSelectedRegion, searchResults }) => {
  return (
    <div className="flex gap-5">
      <div className="h-[1600px] border border-gray-200 absolute left-[120px] top-[120px] rounded-[20px]">
        <RegionFilter selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion} />
        <PriceFilter />
        <MaxPeople />
        <Overnight />
        <RoomCount />
        <Bathrooms />
        <PoolOptions />
        <Advantages />
      </div>

      <div className="flex-1">
        <OffersList selectedRegion={selectedRegion} searchResults={searchResults} />
      </div>
    </div>
  );
};

export default ParentDiv;
