import React from "react";
import { bestOffers } from "../data/offer";
import { icons } from "../data/icons";
import BestOfferItem from "./BestOfferItem";

interface Offer {
  id: number;
  image: string;
  location: string;
  people: number;
  hasGazar: boolean;
  price: string;
  className: string;
  class: string;
}

interface BestOfferProps {
  columns: number;
  selectedRegion: string | null;
  filteredCount: number;
}

const BestOffer: React.FC<BestOfferProps> = ({ columns, selectedRegion, filteredCount }) => {
  const gridCols = columns === 2 ? "grid-cols-[500px_500px]" : "grid-cols-[330px_330px_330px]";
  const opacityStyle = filteredCount > 0 ? "opacity-0 pointer-events-none" : "opacity-100";

  return (
    <div className={`absolute top-[400px] left-[470px] w-[1020px] grid gap-[15px] ${gridCols} ${opacityStyle}`}>
      {bestOffers.map((offer, idx) => (
        <div key={idx}>
          <BestOfferItem offer={offer} icons={icons} />
        </div>
      ))}
    </div>
  );
};

export default BestOffer;
