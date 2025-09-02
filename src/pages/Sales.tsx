import React from "react";
import domik from "../assets/domik.png";
import domik2 from "../assets/domik2.png";
import domik3 from "../assets/domik3.png";
import GiftCardSelector from "../components/GiftCardSelector"; // ✅ Ավելացրու սա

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
            <div className="h-[2px] w-[450px] bg-black relative left-[70px] top-[60px]"></div>
            <div className="absolute left-[600px] top-[120px] text-[40px] font-bold font-sans">
                SPECIAL DISCOUNT
            </div>
            <div className="h-[2px] w-[450px] bg-black relative left-[1030px] top-[60px]"></div>

            <div className="grid grid-cols-3 gap-6 mt-40 px-10 relative top-[0px] left-[10px]">
                {salesData.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform"
                    >
                        <img src={item.image} alt={item.title} className="w-full h-auto" />
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-[700px_700px] relative left-[50px] top-[100px] gap-7">
                <div className="grid grid-rows-[200px_150px] border p-[20px] rounded-[30px]">
                    <div className="text-[32px] font-bold border-b border-orange-500 ">
                        ORDER A <span className="text-orange-400">GIFT CARD</span>
                        <br />
                        SALES.GIFT-CARD.FOR-YOU-AND-OR-<br />
                        FRIENDS<br />
                    </div>
                    <div className="relative top-[30px] font-normal w-[600px]">
                        Don't miss our exclusive discount cards. If you're planning your
                        next holiday with friends or family, our discount cards offer
                        unbeatable savings on a wide range of holiday homes and services.
                        Choose the discount amount on the card.
                    </div>
                </div>

                {/* ✅ ԱՅՍՏԵՂ ԵՆՔ ԻՆՏԵԳՐՈՒՄ GiftCardSelector կոմպոնենտը */}
                <div className="bg-gradient-to-tr from-[#fd993a] to-[#e15b1e] rounded-[30px] grid justify-center">
                    <img
                        className="h-[80px] w-[296px] relative top-[30px] left-[40px]"
                        src="https://amaranoc.am/images/white-logo.svg"
                        alt="logo"
                    />
                    <GiftCardSelector />
                </div>
            </div>
        </div>
    );
};

export default Sales;
