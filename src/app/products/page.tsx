"use client";
import React from "react";
import Link from "next/link";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import Pdata from "@/data/plants.json"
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

function page() {
     const Products = Pdata.plants.filter(
        (plant: Plant) => plant.id
      );
  return (
    <div className="min-h-screen py-12 pt-40 bg-[#E0E7D7]">
<h1 className="text-md md:text-4xl  text-center justify-center font-bold  bg-clip-text text-transparent bg-gradient-to-b
                  from-[#05250B] to-[#bad596]">All Products ({Pdata.plants.length})  </h1>
 <div className="m-10">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
        lg:grid:cols-4  gap-8 justify-center" 
        >
          {Products.map((plant: Plant) => (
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
    
    </div>
  )
}

export default page