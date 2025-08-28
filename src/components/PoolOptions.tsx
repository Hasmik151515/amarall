import React, { useState } from "react";
import { itemso } from "../data/open";
import { itemsc } from "../data/closed";
import { itemsh } from "../data/heated";
import { itemsw } from "../data/without";
import { icons } from "../data/icons";

interface PoolOptionsProps {
    setHideBestOffers: React.Dispatch<React.SetStateAction<boolean>>;
}

const PoolOptions: React.FC<PoolOptionsProps> = ({ setHideBestOffers }) => {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [currentItems, setCurrentItems] = useState<any[]>([]);

    const handleOptionClick = (option: string) => {
        setSelectedOption(option);

        switch (option) {
            case "Open":
                setCurrentItems(itemso);
                break;
            case "Closed":
                setCurrentItems(itemsc);
                break;
            case "Heated":
                setCurrentItems(itemsh);
                break;
            case "Without":
                setCurrentItems(itemsw);
                break;
            default:
                setCurrentItems([]);
        }

        // Երբ սեղմում ենք pool option, BestOffer-ներն ու CommonOffers թաքցնում ենք
        setHideBestOffers(true);
    };

    return (
        <div>
            <div>
                <p className="text-base font-medium absolute top-[1060px] left-[20px]">Pool</p>

                <div className="absolute top-[1100px] left-[20px]  gap-2 grid grid-cols-2">
                    <button className="px-4 py-2 rounded-full border bg-black text-white">All</button>

                    {["Open", "Closed", "Heated", "Without"].map((opt) => (
                        <button
                            key={opt}
                            className={`px-3 py-1 rounded-full border ${selectedOption === opt ? "bg-black text-white" : "border border-grey-200"
                                }`}
                            onClick={() => handleOptionClick(opt)}
                        >
                            {opt}
                        </button>
                    ))}
                </div>


            </div>
            <div className="a grid  grid-cols-[330px_330px_330px] absolute left-[350px] top-[300px] h-[370px] gap-4">

                {currentItems.map((item) => (
                    <div key={item.id} className="rounded-[10px] shadow-[4px_4px_10px_rgba(0,0,0,0.25)] relative w-full h-[370px]">
                        < img
                            className="h-[250px] w-full rounded-t-lg object-cover"
                            src={item.image}
                        />

                        {/* Favorites Heart (Placeholder, կարող ես անիմացիա ավելացնել) */}
                        < i
                            className={`fa-regular fa-heart absolute top-2 right-2 cursor-pointer text-2xl`}
                        ></i>

                        {/* Տվյալների տեքստերը */}
                        <img
                            src={icons.location}
                            className="absolute top-[260px] left-2 w-4 h-4"
                            alt="location"
                        />

                        <span className="absolute top-[260px] left-10 font-medium">
                            {item.location}
                        </span>
                        <img
                            src={icons.users}
                            className="absolute top-[290px] left-2 w-4 h-4"
                            alt="users"
                        />
                        <span className="absolute top-[290px] left-10 font-medium">
                            {item.people}
                        </span>
                        {
                            item.hasGazar && (
                                <img
                                    src={icons.gazaraguyn}
                                    className="absolute bottom-10 right-4 w-6 h-6"
                                    alt="gazar"
                                />
                            )
                        }
                        <img src={icons.pitak} className={item.className} alt="pitak" />
                        <span className={item.class}>{item.price}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PoolOptions;
