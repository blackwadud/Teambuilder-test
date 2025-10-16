"use client";
import { useState } from "react";
import { BannerDataTypes, ProductsTypes } from "../app/page";
import FooterBanner from "../comps/FooterBanner";
import MainBanner from "./MainBanner";
import Products from "../app/Products";

interface HomeProps {
  products: ProductsTypes[];
  bannerData: BannerDataTypes[];
}

const Home = ({ products, bannerData }: HomeProps) => {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | "none">("none");
  const sortedProducts = [...(products || [])].sort((a, b) => {
    if (sortOrder === "asc") return (a.price || 0) - (b.price || 0);
    if (sortOrder === "desc") return (b.price || 0) - (a.price || 0);
    return 0;
  });

  return (
    <main>
      {/* === MAIN BANNER  */}
      <MainBanner banner={bannerData[0]} />

      <section className="  mb-4 flex items-center flex-col">
        <h1
          className=" headTitle px-8 py-4 sm:py-2 sm:text-4xl text-2xl text-secondary
         font-sans font-extrabold sm:rounded-t-3xl"
        >
          Best Selling Headphones
        </h1>
        {/* <p className=" text-base text-secondary">Best in the Market</p> */}
      </section>

      <div className="flex justify-end items-center mt-6 mb-2 px-4">
        <label className="mr-2 text-sm text-zinc-700">Sort by price:</label>
        <select
          className="border rounded px-2 py-1 text-sm"
          onChange={(e) => setSortOrder(e.target.value as any)}
          defaultValue="none"
        >
          <option value="none">Default</option>
          <option value="asc">low to high</option>
          <option value="desc">high to low</option>
        </select>
      </div>

      {/* === SHOW PRODUCTS  */}
      <section
        className=" grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3
       lg:mx-20 overflow-hidden
      "
      >
        {/* === MAP PRODUCTS  */}
        {sortedProducts?.map((products: ProductsTypes) => {
          return <Products key={products._id} products={products} />;
        })}
      </section>

      {/* ==== FOOTER BANNER  */}
      <FooterBanner bannerData={bannerData && bannerData[1]} />
    </main>
  );
};

export default Home;
