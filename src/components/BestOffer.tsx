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
  const gridCols =
    columns === 2 ? "grid-cols-[500px_500px]" : "grid-cols-[330px_330px_330px]";

  const containerStyle =
    filteredCount > 0 ? "opacity-0 pointer-events-none" : "opacity-100";

  return (
    <div
      className={`absolute top-[400px] left-[450px] w-[1020px] grid gap-[15px] ${gridCols} ${containerStyle}`}
    >
      {bestOffers.map((offer: Offer, idx) => {
        // ✅ Եթե 2 column ա ու ինդեքսը 8 է (9-րդ item), չերևա
        if (columns === 2 && idx === 8) return null;

        return <BestOfferItem key={idx} offer={offer} icons={icons} />;
      })}
    </div>
  );
};

export default BestOffer;
