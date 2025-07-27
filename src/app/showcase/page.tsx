import { CustomCodeService } from "@/components/service-custom-code";
import { NoCodeService } from "@/components/service-no-code";
export default function Showcase() {
  return (
    <div className="h-screen w-full flex items-center justify-center font-geist tracking-[-0.04rem] relative radial">
      <div className="w-[258px] h-[258px] grid grid-cols-1 grid-rows-1">
        {/* <NoCodeService /> */}
        <CustomCodeService />
      </div>
    </div>
  );
}
