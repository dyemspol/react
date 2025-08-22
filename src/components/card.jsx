import React from "react";

const Card = (props) => {
  return (
    <div className="border rounded-xl p-4 shadow-md w-60">
      <img
        src={props.src}
        alt={props.alt}
        className="w-full h-40 object-cover rounded-lg mb-3"
      />
      <div className="text-center">
        <h1 className="font-semibold text-lg">{props.title}</h1>
        <p className="text-blue-600 font-bold mt-2">{props.price}</p>
      </div>
    </div>
  );
};

export default Card;
