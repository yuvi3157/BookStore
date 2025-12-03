// import React, { useRef } from "react";
// import list from "../data/list.json";
// import Cards from "./Cards";

// function Freebook() {
//   const filterData = list.filter((data) => data.catagory === "free");

//   const sliderRef = useRef(null);

//   // Each slide width = card width (280px) + gap (20px)
//   const slideWidth = 300;

//   const scrollLeft = () => {
//     sliderRef.current.scrollBy({
//       left: -slideWidth * 3, // Move 3 cards
//       behavior: "smooth",
//     });
//   };

//   const scrollRight = () => {
//     sliderRef.current.scrollBy({
//       left: slideWidth * 3, // Move 3 cards
//       behavior: "smooth",
//     });
//   };

//   return (
//     <>
//       <div className="navbar bg-base-100 shadow-md px-6 py-4 text-3xl font-bold">
//         <h1 className="font-semibold text-xl pb-2">Free Offered Courses</h1>
//       </div>

//       <p className="bg-base-100 px-6 py-3 text-lg leading-relaxed shadow-sm">
//         This platform lets you explore the best free resources and curated tech books.
//       </p>

//       {/* ---------------- Slider Section ---------------- */}
//       <div className="relative px-10 py-10">

//         {/* Left Button */}
//         <button
//           onClick={scrollLeft}
//           className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-900 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 z-10"
//         >
//           ❮
//         </button>

//         {/* Slider Container */}
//         <div
//           ref={sliderRef}
//           className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar py-4"
//           style={{ scrollSnapType: "x mandatory" }}
//         >
//           {filterData.map((item) => (
//             <div
//               key={item.id}
//               className="min-w-[280px] snap-center"
//             >
//               <Cards item={item} />
//             </div>
//           ))}
//         </div>

//         {/* Right Button */}
//         <button
//           onClick={scrollRight}
//           className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-900 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 z-10"
//         >
//           ❯
//         </button>
//       </div>
//     </>
//   );
// }

// export default Freebook;
import React, { useRef } from "react";
import list from "../data/list.json";
import Cards from "./Cards";

function Freebook() {
  const filterData = list.filter((data) => data.catagory === "free");
  const sliderRef = useRef(null);

  // Scroll by one "page" (the visible area). This keeps 3 cards visible on large screens,
  // 2 on medium and 1 on small depending on CSS breakpoints below.
  const scrollLeft = () => {
    const container = sliderRef.current;
    if (!container) return;
    container.scrollBy({ left: -container.clientWidth, behavior: "smooth" });
  };

  const scrollRight = () => {
    const container = sliderRef.current;
    if (!container) return;
    container.scrollBy({ left: container.clientWidth, behavior: "smooth" });
  };

  return (
    <>
      <div className="navbar bg-base-100 shadow-md px-6 py-4 text-3xl font-bold">
        <h1 className="font-semibold text-xl pb-2">Free Offered Courses</h1>
      </div>

      <p className="bg-base-100 px-6 py-3 text-lg leading-relaxed shadow-sm">
        This platform lets you explore the best free resources and curated tech books.
      </p>

      <div className="relative px-6 py-8">
        {/* left arrow */}
        <button
          onClick={scrollLeft}
          aria-label="Previous"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-gray-900 text-white p-3 rounded-full shadow-lg hover:bg-gray-700"
        >
          ❮
        </button>

        {/* slider viewport */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar py-2"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {filterData.map((item) => (
            <div
              key={item.id}
              // flex-none prevents shrinking and ensures each slide keeps its width
              // responsive widths:
              //  - small: show 1 (100%)
              //  - md: show 2 (calc(50% - gap/2))
              //  - lg: show 3 (calc(33.333% - gap*2/3))
              className="flex-none w-[90%] sm:w-[48%] lg:w-[31%] snap-center"
            >
              <Cards item={item} />
            </div>
          ))}
        </div>

        {/* right arrow */}
        <button
          onClick={scrollRight}
          aria-label="Next"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-gray-900 text-white p-3 rounded-full shadow-lg hover:bg-gray-700"
        >
          ❯
        </button>
      </div>
    </>
  );
}

export default Freebook;


