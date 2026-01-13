import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const StarRating = ({ noOfStars = 5 }) => {
  const [t, sett] = useState(second)
  return (
    <div className="stars h-screen w-full flex items-center justify-center text-5xl">
      {[...Array(noOfStars)].map((_, index) => {
        return (
          <FaStar
            key={index}
            onClick={() => handleClick(index)}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
