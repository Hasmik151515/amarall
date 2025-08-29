import React from "react";
import { bestOffers } from "../data/offer";
import { icons } from "../data/icons";
import BestOfferItem from "./BestOfferItem";

interface Offer {
  id: number;
  image: string[];
  location: string;
  people: number;
  hasGazar: boolean;
  price: string;
  className: string;
  class: string;
}

interface BestOfferProps {
  columns: number;
  selectedRegions: string[]; // <-- այստեղ պետք է լինի
  filteredCount: number;
  hideBestOffers: boolean;
}

const BestOffer: React.FC<BestOfferProps> = ({
  columns,
  selectedRegions,
  filteredCount,
  hideBestOffers,
}) => {
  const gridCols = columns === 2 ? "grid-cols-[500px_500px]" : "grid-cols-[330px_330px_330px]";

  // եթե կա գոնե մեկ ընտրված region կամ filteredCount > 0 կամ hideBestOffers true է, անպետք է 0 անենք
  const shouldHide = selectedRegions.length > 0 || filteredCount > 0 || hideBestOffers;

  return (
    <div
      className={`absolute top-[400px] left-[450px] w-[1020px] grid gap-[15px] ${gridCols} transition-opacity duration-500`}
      style={{ opacity: shouldHide ? 0 : 1, pointerEvents: shouldHide ? "none" : "auto" }}
    >
      {bestOffers.map((offer, idx) => {
        if (columns === 2 && idx === 8) return null;
        return <BestOfferItem key={offer.id} offer={offer} icons={icons} />;
      })}
    </div>
  );
};

export default BestOffer;
