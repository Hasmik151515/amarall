import React from "react";
import { showData } from "../data/show";

const Show: React.FC = () => {
    return (
        <div className="grid grid-cols-3 gap-4">
            {showData.map((item, index) => (
                <div key={index} className="border rounded p-4">
                    <img src={item.image} alt={item.title} className="rounded" />
                    <h3 className="text-lg font-semibold mt-2">{item.title}</h3>
                    <p className="text-sm mt-1">{item.description}</p>
                    <span className="text-[#585e6d] font-impact mt-2 block">{item.price}</span>
                </div>
            ))}
        </div>
    );
};

export default Show;
