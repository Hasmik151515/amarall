import { useParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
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

const OfferDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const offer = bestOffers.find((o) => o.id === Number(id));
    const [currency, setCurrency] = useState<"AMD" | "USD" | "EUR" | "RUB">("AMD");
    const convertPrice = (priceAMD: number, currency: "AMD" | "USD" | "EUR" | "RUB") => {
        switch (currency) {
            case "USD":
                return (priceAMD / 400).toFixed(2) + "$"; // օրինակ 1$ ≈ 400֏
            case "EUR":
                return (priceAMD / 430).toFixed(2) + "€"; // 1€ ≈ 430֏
            case "RUB":
                return (priceAMD / 4.5).toFixed(2) + "₽"; // 1₽ ≈ 4.5֏
            default:
                return priceAMD + "Դ"; // AMD by default
        }
    };

    if (!offer) return <h2 className="text-center text-red-500">Offer not found</h2>;

    return (
        <div>
            <div className="w-[1420px] border border-grey h-[86px] relative left-[70px] top-[50px] rounded-[20px] flex items-center justify-center" >

                <i className="fa-solid fa-location-dot text-orange-400 text-[20px] absolute left-[20px] top-[34px] "></i>
                <span className="absolute top-[24px] left-[40px] font-medium text-[25px]">{offer.location}</span>

                <div className="grid grid-rows-2 relative w-[150px] border-l border-r border-gray-200 left-[350px]">
                    <div className="w-[100px] flex justify-center">
                        <span>Price</span>
                    </div>
                    <div className="absolute w-[150px] flex justify-center">
                        <span className={offer.classtwo}>
                            {convertPrice(Number(offer.price.replace(/\D/g, "")), currency)}
                        </span>
                    </div>
                </div>


                <div className="grid grid-rows-2 relative w-[200px] left-[350px] ">
                    <div className="w-[150px] flex justify-center">
                        <span>Overnight price</span>
                    </div>
                    <div className="absolute w-[120px] flex justify-center">
                        <span className={offer.classtwo}>
                            {convertPrice(Number(offer.price.replace(/\D/g, "")), currency)}
                        </span>
                    </div>
                </div>

                <div className="absolute left-[1200px] top-[30px] flex gap-3">
                    <div
                        onClick={() => setCurrency("AMD")}
                        className={`border rounded-full h-9 w-9 flex justify-center items-center cursor-pointer ${currency === "AMD" ? "bg-black text-white" : "bg-white"}`}
                    >
                        Դ
                    </div>
                    <div
                        onClick={() => setCurrency("USD")}
                        className={`border rounded-full h-9 w-9 flex justify-center items-center cursor-pointer ${currency === "USD" ? "bg-black text-white" : "bg-white"}`}
                    >
                        <i className="fa-solid fa-dollar-sign"></i>
                    </div>
                    <div
                        onClick={() => setCurrency("EUR")}
                        className={`border rounded-full h-9 w-9 flex justify-center items-center cursor-pointer ${currency === "EUR" ? "bg-black text-white" : "bg-white"}`}
                    >
                        <i className="fa-solid fa-euro-sign"></i>
                    </div>
                    <div
                        onClick={() => setCurrency("RUB")}
                        className={`border rounded-full h-9 w-9 flex justify-center items-center cursor-pointer ${currency === "RUB" ? "bg-black text-white" : "bg-white"}`}
                    >
                        <i className="fa-solid fa-ruble-sign"></i>
                    </div>
                </div>

            </div >



        </div >
    );
};

export default OfferDetail;
