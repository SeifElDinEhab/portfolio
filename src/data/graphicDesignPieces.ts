export interface GraphicDesignPiece {
  id: string;
  title: string;
  imageSrc: string;
  instagramPostUrl: string;
}

export const graphicDesignPieces: GraphicDesignPiece[] = [
  {
    id: "piece-1",
    title: "وما نيل المطالب بالتمني ولكن تؤخذ الدنيا غلابا",
    imageSrc: "/graphic-design/piece-1.webp",
    instagramPostUrl: "https://www.instagram.com/p/DYFwLtrMBK-/",
  },
  {
    id: "piece-2",
    title: "Your Second Design",
    imageSrc: "/graphic-design/piece-2.jpg",
    instagramPostUrl: "https://www.instagram.com/p/YOUR_POST_ID/",
  },
  {
    id: "piece-3",
    title: "Your Third Design",
    imageSrc: "/graphic-design/piece-3.jpg",
    instagramPostUrl: "https://www.instagram.com/p/YOUR_POST_ID/",
  },
  // Add more pieces here
];
