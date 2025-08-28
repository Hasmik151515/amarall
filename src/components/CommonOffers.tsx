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
    filteredCount: number;
    hideBestOffers: boolean; // ✅ որպես prop փոխանցվում է
}

const CommonOffers: React.FC<CommonOffersProps> = ({
    columns,
    selectedRegion,
    filteredCount,
    hideBestOffers // ✅ ստանում ենք prop
}) => {
    const gridCols =
        columns === 2 ? "grid-cols-[500px_500px]" : "grid-cols-[330px_330px_330px]";

    // ✅ position-ները ըստ column-ի
    const positionStyle =
        columns === 2
            ? "top-[2000px] left-[450px]"
            : "top-[1600px] left-[450px]";

    // ✅ opacity-ն նաև hideBestOffers-ի վրա հիմնված
    const containerStyle =
        filteredCount > 0 || hideBestOffers
            ? "opacity-0 pointer-events-none transition-opacity duration-500"
            : "opacity-100 transition-opacity duration-500";

    return (
        <div>
            <p className="absolute top-[1560px] left-[450px] font-medium text-[16px]">
                Common Offers
            </p>

            <div
                className={`absolute w-[1020px] grid gap-4 ${gridCols} ${containerStyle} ${positionStyle}`}
            >
                {commonOffers.map((offer: Offer, idx) => {
                    if (columns === 2 && idx === 8) return null;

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
        </div>
    );
};

export default CommonOffers;
