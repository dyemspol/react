import React from "react";

const Card = (props) => {
  return (
    <tr className="hover:bg-gray-50">
      <td className="px-4 border">{props.firstname}</td>
      <td className="px-4 border">{props.lastname}</td>
      <td className="px-4 border">{props.age}</td>
      <td className="px-4 border">{props.email}</td>
      <td className="px-4 border">{props.phone}</td>
      <td className="px-4 border">{props.address}</td>
    </tr>
  );
};

export default Card;
