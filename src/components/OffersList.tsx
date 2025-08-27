import React, { useEffect, useState } from "react";

interface Offer {
    id: string;
    image: string;
    location: string;
    price: string;
    people: number;
}

interface OffersListProps {
    selectedRegion: string | null;
}

function OffersList({ selectedRegion }: OffersListProps) {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://amaranoc4-default-rtdb.firebaseio.com/offers.json")
            .then((res) => res.json())
            .then((data) => {
                if (!data) {
                    setOffers([]); // ⚡ null depq
                    setLoading(false);
                    return;
                }
                const offersArray = Array.isArray(data) ? data : Object.values(data);
                setOffers(offersArray as Offer[]);
                setLoading(false);
            })
            .catch(() => {
                setOffers([]); // ⚡ error depq
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading offers...</p>;

    const filteredOffers = selectedRegion
        ? offers.filter((offer) => offer.location === selectedRegion)
        : offers;

    return (
        <div className="grid grid-cols-3 gap-5">
            {filteredOffers.map((offer) => (
                <div
                    key={offer.id}
                    className="h-[370px] w-[330px] rounded-[10px] shadow p-2 border"
                >
                    <img
                        className="h-[250px] w-[330px] rounded-[10px]"
                        src={offer.image}
                        alt={offer.location}
                    />
                    <p className="font-bold">{offer.location}</p>
                    <p>{offer.people} people</p>
                    <p>{offer.price}</p>
                </div>
            ))}
        </div>
    );
}

export default OffersList;
