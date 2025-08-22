import React from "react";
import Card from "./components/card";
import People from "./products";

const App = () => {
  return (
    <>
      <table>
        <thead className="bg-red-100 text-gray-700">
          <tr>
            <th className="px-4  border">Firstname</th>
            <th className="px-4  border">Lastname</th>
            <th className="px-4  border">Age</th>
            <th className="px-4 border">Email</th>
            <th className="px-4 border">Phone</th>
            <th className="px-4  border">Address</th>
          </tr>
        </thead>
        <tbody>
          {People.map((name) => (
            <Card
              firstname={name.firstName}
              lastname={name.lastName}
              age={name.age}
              email={name.email}
              phone={name.phone}
              address={name.address}
            />
          ))}
        </tbody>
      </table>
    </>
  );
};

export default App;
