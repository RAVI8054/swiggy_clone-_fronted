import { useRef } from "react";


const Search = ({ restaurantDetails, setAllRestArray }) => {
    function handleSearch(searchText) {
        const searchedRest = restaurantDetails.filter((restaurant) =>
            restaurant.info.name.toLowerCase().includes(searchText.toLowerCase())
        );
        setAllRestArray(searchedRest);
    }

    return (
        <div className="w-full sm:w-auto flex justify-center sm:justify-start">
            <input
                onChange={(e) => handleSearch(e.target.value)}
                type="text"
                placeholder="Search restaurants..."
                className="w-full h-10  sm:w-72 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-300 transition duration-200"
            />
        </div>
    );
};

export default Search;
