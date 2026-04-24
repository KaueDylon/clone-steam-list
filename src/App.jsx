import { useState } from "react";
import "./App.css";
import TitleDefault from "./components/TitleDefault";
import SubTitleDefault from "./components/SubTitleDefault";
import BoxCard from "./components/BoxCard";
import BrowseAllButton from "./components/BrowseAllButton";

function App() {
  const [produtos] = useState([
    {
      id: 1,
      name: "Farcry 4",
      price: 59.99,
      discount: true,
      discountPercent: 10,
      inWishList: true,
      totalWishes: 248,
    },
    {
      id: 2,
      name: "Battlefield 1",
      price: 39.99,
      discount: true,
      discountPercent: 40,
      inWishList: false,
      totalWishes: 683,
    },
    {
      id: 3,
      name: "Skyrim",
      price: 20.0,
      discount: true,
      discountPercent: 5,
      inWishList: false,
      totalWishes: 421,
    },
    {
      id: 4,
      name: "Fallout New Vegas",
      price: 49.99,
      discount: false,
      discountPercent: 5,
      inWishList: true,
      totalWishes: 28,
    },
    {
      id: 5,
      name: "Euro Truck Simulator 2",
      price: 39.99,
      discount: true,
      discountPercent: 70,
      inWishList: true,
      totalWishes: 482,
    },
    {
      id: 6,
      name: "Horizon Zero Down",
      price: 139.99,
      discount: true,
      discountPercent: 25,
      inWishList: false,
      totalWishes: 501,
    },
  ]);
  return (
    <>
      <div className="w-screen min-h-screen bg-[#252E40]">
        <div className="max-w-[1000px] mx-auto w-full">
          <div className="p-16">
            <div className="py-10">
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-4">
                  <TitleDefault>RECOMMENDED</TitleDefault>
                  <SubTitleDefault>
                    Based on what you've been playing
                  </SubTitleDefault>
                </div>

                <BrowseAllButton />
              </div>

              <div className="overflow-x-auto py-4">
                <div className=" flex gap-4 w-max">
                  {produtos.map((produto) => (
                    <BoxCard key={produto.id} produto={produto} />
                  ))}
                </div>
              </div>
            </div>
            {/* */}
            <div>
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-4">
                  <TitleDefault>TOP WISHLISTS</TitleDefault>
                  <SubTitleDefault>Popular wishlisted games</SubTitleDefault>
                </div>

                <BrowseAllButton />
              </div>

              <div className="overflow-x-auto py-4">
                <div className=" flex gap-4 w-max">
                  {[...produtos]
                    .sort((a, b) => b.totalWishes - a.totalWishes)
                    .map((produto) => (
                      <BoxCard key={produto.id} produto={produto} />
                    ))}
                </div>
              </div>
            </div>

            <div className="py-10">
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-4">
                  <TitleDefault>ON YOUR WISHLIST</TitleDefault>
                  <SubTitleDefault>#MyWish</SubTitleDefault>
                </div>

                <BrowseAllButton />
              </div>

              <div className="overflow-x-auto py-4">
                <div className=" flex gap-4 w-max">
                  {produtos
                    .filter((produto) => produto.inWishList)
                    .map((produto) => (
                      <BoxCard key={produto.id} produto={produto} />
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
