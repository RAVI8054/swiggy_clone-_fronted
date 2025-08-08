import { useEffect, useState } from 'react'
import axios from 'axios'

function ApiCalling() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [allRestaurantArr, setAllRestaurantArr] = useState([]);

    const API = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.97530&lng=77.59100&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";


    const errorMessages = [
        "API failed. It depends on Swiggy's mood 😅",
        "Oops! Swiggy took a break ☕",
        "Backend chef is sleeping 😴",
        "No response from kitchen 🔌",
        "Swiggy servers went on vacation 🌴",
    ];
    useEffect(() => {
        async function calling() {
            try {
                let resp = await axios.get(API);
                setAllRestaurantArr(resp.data.data.cards[2].card.card.gridElements.infoWithStyle.restaurants);
                setLoading(false);
            } catch (err) {
                console.error("API error:", err);
                const randomIndex = Math.floor(Math.random() * errorMessages.length);
                setError(errorMessages[randomIndex]);
                setLoading(false);
            }
        }

        calling();
    }, []);

    return { allRestaurantArr, loading, error };
}

export default ApiCalling;
