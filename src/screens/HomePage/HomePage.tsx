import { SearchIcon } from "lucide-react";
// import React from "react";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { HeaderSection } from "./sections/HeaderSection";
import { MainContentSection } from "./sections/MainContentSection";

export const HomePage = (): JSX.Element => {
  // Food category icons data
  const foodIcons = [
    { src: "/a1.svg", alt: "Salad/Bowl" },
    { src: "/a2.svg", alt: "Drink/Cocktail" },
    { src: "/a3.svg", alt: "Pizza" },
    { src: "/a4.svg", alt: "Dessert/Cake" },
    { src: "/a5.svg", alt: "Pasta/Noodles" },
    { src: "/a6.svg", alt: "Burger" },
  ];

  return (
    <div className="bg-white flex flex-row justify-center w-full">
      <div className="bg-white overflow-hidden w-full max-w-[1512px] relative">
        <HeaderSection />

        <div className="w-full mt-[100px]">
          <div className="w-full">
            <div className="relative w-full bg-[url(/freepik-new-project-20240927172941wvru-1.png)] bg-cover bg-center py-20">
              <Card className="relative w-full max-w-[1084px] mx-auto rounded-lg overflow-hidden backdrop-blur backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(8px)_brightness(100%)] bg-[linear-gradient(0deg,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.1)_100%),linear-gradient(180deg,rgba(252,237,239,0.5)_40%,rgba(255,174,188,0.5)_100%)]">
                <CardContent className="flex flex-col items-center gap-[60px] py-[109px] px-[184px]">
                  <div className="flex items-center gap-2.5 px-5 py-7 relative self-stretch w-full bg-white rounded-md">
                    <SearchIcon className="w-4 h-4 text-gray-400" />
                    <Input
                      className="border-none shadow-none focus-visible:ring-0 font-text-normal-16 text-gray-300 flex-1"
                      placeholder="SearchIcon for restaurant or item"
                    />
                  </div>

                  <div className="inline-flex items-end gap-10 relative">
                    {foodIcons.map((icon, index) => (
                      <img
                        key={`food-icon-${index}`}
                        className="relative w-[92px] h-[92px]"
                        alt={icon.alt}
                        src={icon.src}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="absolute w-[100px] h-[100px] top-[395px] right-[115px] bg-[#d9d9d9] rounded-[50px]" />

        <MainContentSection />
      </div>
    </div>
    </div>
  );
};

