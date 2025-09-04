import { NoCodeService } from "./service-no-code";
import { CustomCodeService } from "./service-custom-code";
import { ThreeDService } from "./service-3d";

export function ServicesSection() {
  return (
    <section className="pb-8 md:pb-12 pt-12 md:pt-24 max-w-3xl w-full mx-auto">
      <div className="relative w-full">
        <h2 className="text-xl md:text-2xl text-neutral-600 font-semibold mb-4 md:mb-6">
          I can help with
        </h2>
        <ul className="w-full grid grid-cols-1 min-[540px]:grid-cols-2 md:grid-cols-3 gap-4">
          <NoCodeService />
          <CustomCodeService />
          <ThreeDService />
        </ul>
      </div>
    </section>
  );
}
