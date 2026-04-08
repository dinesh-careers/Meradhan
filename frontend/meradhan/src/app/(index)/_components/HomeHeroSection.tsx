import SectionWrapper from "@/global/components/basic/section/SectionWrapper";
import { cn } from "@/lib/utils";
import { FaCheck } from "react-icons/fa";
import DhanGptHeroInput from "./elements/DhanGptHeroInput";

function HomeHeroSection() {
  return (
    <SectionWrapper className="flex-col justify-center items-center bg-[#001c37] py-[60px] w-full flx">
      <div className="h-full text-white text-center container">
        <div className="flex flex-col justify-center items-center gap-5 h-full">
          <div className="flex items-center gap-2">
            <span className="bg-secondary text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">✓</span>
            <span className="text-sm font-medium">SEBI Registered Stock Broker</span>
          </div>

          <h1 className={cn("lg:text-[44px] text-3xl", "quicksand-medium")}>
            <span className="text-secondary quicksand-semibold">
              AI-Powered
            </span>{" "}
            Fixed Income Investment Platform
          </h1>

          <div className="flex flex-wrap justify-center gap-4">
            {["Listed Bonds", "8 - 12% Fixed Returns", "Sell Anytime"].map((item) => (
              <div key={item} className="flex items-center gap-2 border border-white/30 rounded-full px-5 py-2 text-sm">
                <FaCheck className="text-white" size={14} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <p>Bonds sound confusing? MeraDhan-GPT&apos;s got your back!</p>
          <DhanGptHeroInput />
        </div>
      </div>
    </SectionWrapper>
  );
}

export default HomeHeroSection;
