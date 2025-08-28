import React from "react";
import { commonOffers } from "../data/offer";
import { icons } from "../data/icons";
import BestOfferItem from "./BestOfferItem";

interface Offer {
    id: number;
    image: string;
    location: string; // <-- օգտագործվում է որպես region
    people: number;
    hasGazar: boolean;
    price: string;
    className: string;
    class: string;
}

interface CommonOffersProps {
    columns: number;
    selectedRegion: string | null;
    filteredCount: number; // Ավելացրու սա
}

const CommonOffers: React.FC<CommonOffersProps> = ({ columns, selectedRegion, filteredCount }) => {
    const gridCols = columns === 2 ? "grid-cols-[500px_500px]" : "grid-cols-[330px_330px_330px]";

    // Եթե filteredCount > 0, ամբողջ CommonOffers-ն անջատվում է
    const containerStyle = filteredCount > 0 ? "opacity-0 pointer-events-none" : "opacity-100";

    return (
        <div className={`absolute top-[1600px] left-[470px] w-[1020px] grid gap-4 ${gridCols} ${containerStyle}`}>
            {commonOffers.map((offer: Offer, idx) => {
                const style = !selectedRegion || offer.location === selectedRegion ? "opacity-100" : "opacity-0 pointer-events-none";

                return (
                    <div key={idx} className={style}>
                        <BestOfferItem offer={offer} icons={icons} />
                    </div>
                );
            })}
        </div>
    );
};

export default CommonOffers;
