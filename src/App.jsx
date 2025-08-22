import React from "react";
import Card from "./components/card";
import Product from "./products";
const App = () => {
  // const ProductList = Product.map((Product) => {
  //   return (
  //     <Card
  //       key={Product.id}
  //       src={Product.image}
  //       alt={Product.alt}
  //       title={Product.name}
  //       price={Product.price}
  //     />
  //   );
  // });
  return (
    <div>
      <h1 className="text-center text-2xl pb-10">Cards</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-y-10 justify-items-center">
        {Product.map((p) => (
          <Card key={p.id} src={p.image} title={p.name} price={p.price} />
        ))}
      </div>
    </div>
  );
};

export default App;
