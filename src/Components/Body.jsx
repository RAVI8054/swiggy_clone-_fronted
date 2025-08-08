import { useEffect, useState } from "react"
import ApiCalling from "./ApiCalling"
import RestaurantCard from "./RestaurantCard"
import Search from "./Search"

function Body() {
  // console.log(ApiCalling())
  const { allRestaurantArr, loading, error } = ApiCalling();

  // state for change filter items
  const [allRestArray, setAllRestArray] = useState(allRestaurantArr);

  // state for conditional click
  let [isClicked, setIsClicked] = useState(false);
  let [isClicked2, setIsClicked2] = useState(false);

  useEffect(() => {
    if (allRestaurantArr && allRestaurantArr.length) {
      setAllRestArray(allRestaurantArr);
    }
  }, [allRestaurantArr]);

  // filter for rating
  function filterTopRatedRest(restaurantDetails) {
    let ratingFilteredArr = restaurantDetails.filter(
      (restaurant) => restaurant.info.avgRating >= 4.6
    );
    // console.log(ratingFilteredArr);
    setAllRestArray(ratingFilteredArr);
    setIsClicked(true);
    setIsClicked2(false);
  }

  //rest filter Button
  function restfilter(restaurantDetails) {
    setAllRestArray(restaurantDetails);
    setIsClicked2(true);
    setIsClicked(false);
  }


  // error and loding handling
  if (loading) return (
    <div className="flex justify-center items-center h-[50vh]">
      <h1 className="text-4xl text-red-600 font-bold">Loading... data is coming 🚀</h1>
    </div>
  );
  if (error) return (
    <div className="flex justify-center items-center h-[50vh]">
      <h1 className="text-4xl text-red-600 font-bold">{error}</h1>
    </div>
  );

  return (
    <div>
      <h1 className="font-bold text-2xl px-4 m-2 md:m-6 text-center md:text-left">
        Restaurants with online food delivery
      </h1>

      {/* 
        Parent container:
        - Stack on mobile
        - Single row on md+
        - All items same height with h-10
      */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 px-4 md:px-10 mb-2">

        {/* Buttons wrapper: side by side from xs+ */}
        <div className="flex flex-row gap-4 w-full md:w-auto">
          {/* Button 1 */}
          <button
            onClick={() => filterTopRatedRest(allRestaurantArr)}
            className={`px-4 h-10 border rounded transition-colors duration-200 flex-1 md:flex-none ${isClicked ? "bg-amber-300" : "bg-white hover:bg-gray-100"
              }`}
          >
            Rating 4.6+
          </button>

          {/* Button 2 */}
          <button
            onClick={() => restfilter(allRestaurantArr)}
            className={`px-4 h-10 border rounded transition-colors duration-200 flex-1 md:flex-none ${isClicked2 ? "bg-amber-300" : "bg-white hover:bg-gray-100"
              }`}
          >
            Rest
          </button>
        </div>

        {/* Search input: same height, full width on small, auto on md+ */}
        <div className="w-full md:flex-1 h-10">
          <Search restaurantDetails={allRestaurantArr} setAllRestArray={setAllRestArray} />
        </div>
      </div>

      {/* Responsive restaurant cards grid */}
      <div className="grid grid-cols-1 justify-items-center  gap-2  sm:grid-cols-2  sm:gap-2  md:grid-cols-3 lg:grid-cols-4 lg:gap-2 w-11/12 mx-auto">
        <RestaurantCard restArray={allRestArray} />
      </div>
    </div>
  )
}

export default Body
