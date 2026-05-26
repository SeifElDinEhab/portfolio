import { GraphicDesignClient } from "@/components/graphicDesignClient";
import { graphicDesignPieces } from "@/data/graphicDesignPieces";
import { Footer } from "@/components/footer";

export default function GraphicDesignPage() {
  return (
    <main className="font-geist tracking-[-0.03rem] radial px-6 md:px-0">
      <div className="fixed top-0 left-0 right-0 h-16 z-50 pointer-events-none progressive-blur-top" />
      <div className="fixed bottom-0 left-0 right-0 h-16 z-50 pointer-events-none progressive-blur-bottom" />

      <GraphicDesignClient pieces={graphicDesignPieces} />
      <Footer />
    </main>
  );
}
