import React from "react";
import { FaTags } from "react-icons/fa";

function Offer() {
    const offers = [
        {
            id: 1,
            title: "50% OFF on First Order",
            code: "FIRST50",
            description: "Valid on orders above ₹149 at select restaurants.",
        },
        {
            id: 2,
            title: "Free Delivery",
            code: "DELIVERFREE",
            description: "No delivery charge on orders above ₹199.",
        },
        {
            id: 3,
            title: "30% OFF on Pizza Orders",
            code: "PIZZALOVE",
            description: "Applicable at top pizza outlets. Max discount ₹100.",
        },
        {
            id: 4,
            title: "20% Cashback via PayTM",
            code: "PAYTM20",
            description: "Up to ₹50 cashback on using PayTM wallet.",
        },
        {
            id: 5,
            title: "80% Cashback via internshala",
            code: "INTERNSHALA",
            description: "Up to ₹500 cashback on using IInternshala wallet.",
        }, {
            id: 6,
            title: "60% OFF on Pizza+cold Drink Orders",
            code: "PIZZACOLD",
            description: "Applicable at top pizza outlets. Max discount ₹400.",
        },
    ];

    return (
        <div className="pt-10 pb-10  h-[75vh] px-4 md:px-10 bg-gray-100  dark:bg-gray-300 ">
            <h1 className="text-3xl font-bold text-center mb-6 text-orange-600 dark:text-orange-400">
                🔥 Offers for You
            </h1>

            <div className="flex flex-wrap gap-6 justify-center">
                {offers.map((offer) => (
                    <div
                        key={offer.id}
                        className="flex items-start gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-lg w-full md:w-[45%] lg:w-[30%] transition duration-300"
                    >
                        <div className="text-orange-500 text-3xl mt-1">
                            <FaTags />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                                {offer.title}
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                {offer.description}
                            </p>
                            <span className="text-sm mt-1 inline-block font-medium text-green-600 dark:text-green-400">
                                Use Code: {offer.code}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Offer;
