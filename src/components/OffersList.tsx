import React, { useEffect, useState } from "react";

export interface Offer {
    id: string;
    image: string;
    location: string;
    price: string;
    people: number;
}

interface OffersListProps {
    selectedRegion: string | null;
    searchResults?: Offer[];
}

const OffersList: React.FC<OffersListProps> = ({ selectedRegion, searchResults }) => {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://amaranoc4-default-rtdb.firebaseio.com/offers.json")
            .then((res) => res.json())
            .then((data) => {
                const offersArray = data ? (Array.isArray(data) ? data : Object.values(data)) : [];
                setOffers(offersArray as Offer[]);
                setLoading(false);
            })
            .catch(() => {
                setOffers([]);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading offers...</p>;

    const dataToShow = searchResults || offers;

    const filteredOffers = selectedRegion
        ? dataToShow.filter((offer) => offer.location === selectedRegion)
        : dataToShow;

    return (
        <div className="grid grid-cols-3 gap-4 mt-5">
            {filteredOffers.map((offer) => (
                <div key={offer.id} className="border rounded p-2 shadow">
                    <img
                        src={offer.image}
                        alt={offer.location}
                        className="w-full h-40 object-cover rounded"
                    />
                    <p className="font-bold">{offer.location}</p>
                    <p>{offer.people} people</p>
                    <p>{offer.price}</p>
                </div>
            ))}
        </div>
    );
};

export default OffersList;
