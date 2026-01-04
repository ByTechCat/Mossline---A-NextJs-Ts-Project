import Link from "next/link";
import { Button } from "@/components/ui/moving-border";
import { BackgroundGradientAnimation } from "./ui/background-gradient-animation";



function HeroSection() {
    return (

    
        
        <div className="h-auto md:[40rem] w-full rounded-md flex
    flex-col items-center justify-center relative overflow-hidden
    mx-auto py-10 md:py-0 ">
      <BackgroundGradientAnimation>
            <div className="p-4 md:mt-55 relative z-10 w-full text-center">
                <h1  className="mt-30 md:mt-0 text-4xl md:text-7xl
                 font-bold bg-clip-text text-transparent bg-gradient-to-b
                  from-[#05250B] to-[#bad596]">Grow Something Beautiful</h1>
                <p  className="mt-8 mb-10 font-semibold text-base md:text-lg text-[#05250B] max-w-xl mx-auto">
                 From compact succulents to statement plants, this collection offers a range of options for different environments and preferences.</p>
            <div className="mt-4">
 <Link href={"/products"}>
                    <Button
                    borderRadius="1.75rem"
                    className="bg-[#bad596] text-[#05250B] border-xl  border-[#05250B]"
                    >
                    Explore Now
                    </Button>
                </Link>


    
            </div>
            </div>
            </BackgroundGradientAnimation>
        </div>
    )
}

export default HeroSection