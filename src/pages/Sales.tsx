import domik from "../assets/domik.png";
import domik2 from "../assets/domik2.png";
import domik3 from "../assets/domik3.png";
import GiftCardSelector from "../components/GiftCardSelector";
import GiftCardSection from "../components/GiftCardSection";
import CommonOffersSection from "../components/CommonOffersSection";
import Footertwo from "../components/footertwo";
import LastParttwo from "../components/LastParttwo";

import SpecialDiscount from "../components/SpecialDiscount";
import { bestOffers } from "../data/offer";
import { icons } from "../data/icons";
import TopOffersSection from "../components/TopOffersSection";

import React, { useState, useEffect } from "react";

interface SaleItem {
    id: number;
    title: string;
    image: string;
}

const salesData: SaleItem[] = [
    { id: 1, title: "Discount 1", image: domik },
    { id: 2, title: "Discount 2", image: domik2 },
    { id: 3, title: "Discount 3", image: domik3 },
];

const Sales: React.FC<{ onLogout: () => void; userEmail: string | null }> = ({
    onLogout,
    userEmail,
}) => {
    return (
        <div>
            {/* --- Special Discount --- */}
            <SpecialDiscount salesData={salesData} />

            {/* --- Gift Card --- */}
            {/* <GiftCardSelector /> */}
            <GiftCardSection />
            {/* --- Top Offers --- */}
            <TopOffersSection />
            <CommonOffersSection />
            <Footertwo />
            <LastParttwo />
        </div >
    );
};


// const OfferCard: React.FC<{
//     offer: {
//         id: number;
//         image: string[];
//         location: string;
//         people: number;
//         price: string;
//         className: string;
//         class: string;
//     };
//     icons: { users: string; pitak: string; location: string }
// }> = ({ offer, icons }) => {
//     const [currentImageIndex, setCurrentImageIndex] = useState(0);

//     const goToPrevImage = () => {
//         setCurrentImageIndex((prev) =>
//             prev === 0 ? offer.image.length - 1 : prev - 1
//         );
//     };

//     const goToNextImage = () => {
//         setCurrentImageIndex((prev) =>
//             prev === offer.image.length - 1 ? 0 : prev + 1
//         );
//     };

//     // ✅ Auto-slide (3 վայրկյան)
//     useEffect(() => {
//         const interval = setInterval(() => {
//             setCurrentImageIndex((prev) =>
//                 prev === offer.image.length - 1 ? 0 : prev + 1
//             );
//         }, 3000); // 3 վայրկյան

//         return () => clearInterval(interval);
//     }, [offer.image.length]);

//     return (
//         <div className="rounded-[10px] shadow-[4px_4px_10px_rgba(0,0,0,0.25)] relative w-full h-[370px] overflow-hidden">
//             {/* 🖼️ Նկար */}
//             <div className="relative h-[250px] w-full overflow-hidden">
//                 <img
//                     className="h-full w-full object-cover"
//                     src={offer.image[currentImageIndex]}
//                     alt={offer.location}
//                 />

//                 {/* ◀️ Prev / Next ▶️ */}
//                 {/* {offer.image.length > 1 && (
//                     <>
//                         <button
//                             onClick={goToPrevImage}
//                             className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/50 text-white rounded-full px-2"
//                         >
//                             ◀
//                         </button>
//                         <button
//                             onClick={goToNextImage}
//                             className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/50 text-white rounded-full px-2"
//                         >
//                             ▶
//                         </button>
//                     </>
//                 )} */}

//                 {/* {offer.image.length > 1 && (
//                     <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
//                         {offer.image.map((_, index) => (
//                             <button
//                                 key={index}
//                                 className={`h-2 w-2 rounded-full transition-colors ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'
//                                     }`}
//                                 onClick={(e) => {
//                                     e.stopPropagation();
//                                     goToNextImage();
//                                 }}
//                                 aria-label={`Go to image ${index + 1}`}
//                             />
//                         ))}
//                     </div>
//                 )} */}
//             </div>

//             {/* 📍 Տեղանքը */}

//             <img src={icons.location} className="absolute top-[260px] left-2" alt="location" />
//             <span className="absolute top-[260px] left-[40px] font-medium">{offer.location}</span>


//             {/* 👥 Մարդկանց քանակը */}
//             <img
//                 src={icons.users}
//                 className="absolute top-[257px] left-[210px]"
//                 alt="users"
//             />
//             <div className="absolute top-[260px] left-[240px]">
//                 <span className="font-medium">{offer.people}</span>
//             </div>

//             {/* 💰 Գինը */}
//             <img src={icons.pitak} className={offer.className} alt="pitak" />
//             <span className={offer.class}>{offer.price}</span>
//         </div>
//     );
// };


export default Sales;
