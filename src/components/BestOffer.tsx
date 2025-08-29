import React from "react";
import { bestOffers } from "../data/offer";
import { icons } from "../data/icons";
import BestOfferItem from "./BestOfferItem";

interface Offer {
  id: number;
  image: string[]; // Changed from string to string[]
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
  hideBestOffers: boolean;
}

const BestOffer: React.FC<BestOfferProps> = ({
  columns,
  filteredCount,
  hideBestOffers,
}) => {
  const gridCols = columns === 2 ? "grid-cols-[500px_500px]" : "grid-cols-[330px_330px_330px]";

  const containerStyle =
    filteredCount > 0 || hideBestOffers
      ? "opacity-0 pointer-events-none transition-opacity duration-500"
      : "opacity-100 transition-opacity duration-500";

  return (
    <div className={`absolute top-[400px] left-[450px] w-[1020px] grid gap-[15px] ${gridCols} ${containerStyle}`}>
      {bestOffers.map((offer, idx) => {
        if (columns === 2 && idx === 8) return null;
        return <BestOfferItem key={offer.id} offer={offer} icons={icons} />;
      })}
    </div>
  );
};

export default BestOffer;