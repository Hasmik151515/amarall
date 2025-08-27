import React from "react";
import { bestOffers } from "../data/offer";
import { icons } from "../data/icons";
import BestOfferItem from "./BestOfferItem";

interface Offer {
  id: number;
  image: string;
  location: string; // <-- օգտագործում ենք location որպես region
  people: number;
  hasGazar: boolean;
  price: string;
  className: string;
  class: string;
}

interface BestOfferProps {
  columns: number;
  selectedRegion: string | null;
}

const BestOffer: React.FC<BestOfferProps> = ({ columns, selectedRegion }) => {
  const gridCols = columns === 2 ? "grid-cols-[500px_500px]" : "grid-cols-[330px_330px_330px]";

  return (
    <div className={`absolute top-[400px] left-[470px] w-[1020px] grid gap-[15px] ${gridCols}`}>
      {bestOffers.map((offer: Offer, idx) => {
        const style =
          !selectedRegion || offer.location === selectedRegion
            ? "opacity-100"
            : "opacity-0 pointer-events-none";

        return (
          <div key={idx} className={style}>
            <BestOfferItem offer={offer} icons={icons} />
          </div>
        );
      })}
    </div>
  );
};

export default BestOffer;
