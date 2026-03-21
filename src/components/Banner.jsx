// import React from "react";


// const Banner = ({ title, subtitle, imageUrl }) => {
//   return (
//     <div className="relative h-[80vh]  md:h-[650px] 2xl:h-[750]">
//       {/* Background Image */}
//       <img
//         src={imageUrl}
//         alt={title}
//         className="absolute inset-0 w-full h-full object-cover"
//       />
//       <div className="absolute inset-0 bg-black opacity-40"></div>

//       {/* Text Content */}
//       <div className=" px-4 md:px-10 lg:px-16 xl:px-20 2xl:px-28 absolute inset-0 flex flex-col justify-center  text-white/80   ">
//         <div className="  font-cormorant text-[60px] mb-4 font-semibold  capitalize">
//           {title}
//         </div>
//         {subtitle && (
//           <p className=" font-quicksand  text-sm  sm:text-left  max-w-xl capitalize">
//             {subtitle}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Banner;


import React from "react";

const Banner = ({ title, subtitle, imageUrl }) => {
  return (
    <div className="relative h-[40vh] md:h-[650px] lg:h-[80vh] 2xl:h-[90vh]">
      
      {/* Background Image */}
      <img
        src={imageUrl}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center max-w-[1300px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-0 h-full text-white">
        
        {/* Title */}
        <h1 className="font-cormorant font-semibold capitalize leading-tight 
          text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-3 md:mb-4">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="font-quicksand text-xs sm:text-sm md:text-base max-w-xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default Banner;