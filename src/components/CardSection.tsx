"use client";
import Link from "next/link";
import Pdata from "@/data/plants.json";
import { BackgroundGradient } from "./ui/background-gradient";
import Image from "next/image";

interface Plant {
  id: number;
  name: string;
  slug: string;
  category: string;
  description: string;
  isFeatured: boolean;
  price: number;
  image: string;
}
function CardSection() {
  const FeaturedPlants = Pdata.plants.filter(
    (plant: Plant) => plant.isFeatured
  );
  return (
    <div className="py-12 bg-[#E0E7D7] text-black">
      <div>
        <div className="text-center">
          <h2
            className="text-base
             text-[#05250B] font-semibold tracking-wide
           uppercase  "
          >
            Featured Plants
          </h2>
          <p
            className="mt-2 text-3xl leading-8
            font-extrabold tracking-tight text-[#05250B]
            sm:text-4xl"
          >
            Create Your Green Sanctuary
          </p>
        </div>
      </div>
      <div className="m-10">
        <div
          className="grid grid-cols-1 sm:grid-cols-2
        lg:grid:cols-3 gap-8 justify-center"
        >
          {FeaturedPlants.map((plant: Plant) => (
            <div key={plant.id} className="flex justify-center">
              <BackgroundGradient
                className="flex flex-col rounded-[20px] bg-[#E0E7D7] overflow-hidden h-full max-w-sm"   >
                <div
                  className="p-4 sm:p-6 flex flex-col items-center text-center grow"
                >
                    <Link href={`/plants/${plant.slug}`} 
                   className="block p-4 w-full hover:shadow-lg transition">
    <div className="relative w-full h-[220px] rounded-xl overflow-hidden">
          <Image
        src={plant.image}
        alt={plant.name}
        width={300}
        height={300}
        sizes="(max-width: 768px) 100vw, 300px"
      className="object-cover"
      />
    </div>

                  <p
                    className="text-lg sm:text-xl text-black mt-4" >
                    {plant.name}
                  </p>
                  <p className="text-sm text-black grow">{plant.description}</p>
                     <p className="text-sm text-black grow">Rs: {plant.price}</p>
            </Link>
               
                </div>
              </BackgroundGradient>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-20 text-center">
        <Link
          href={"/products"}
          className=" px-6 py-3 rounded-xl
    bg-black/5
    backdrop-blur-lg
    border border-[#05250B]/30
    text-gray-900
    hover:bg-[#05250B]/10
    transition"
        >
          View All Products
        </Link>
      </div>
    </div>
  );
}

export default CardSection;
