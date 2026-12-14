"use client";
import { useEffect, useRef, useState } from "react";
import { tools, type ToolId } from "@/data/tools";

export function ToolBadge({ id }: { id: ToolId }) {
  const { name, icon } = tools[id];
  const imgRef = useRef<HTMLImageElement>(null);
  const [iconMissing, setIconMissing] = useState(false);

  // onError can fire before hydration, so also check an already-failed image.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) setIconMissing(true);
  }, []);

  return (
    <li className="inline-flex items-center gap-1.5 rounded-full bg-neutral-200/60 px-2 py-0.5 text-xs text-neutral-600">
      {!iconMissing && (
        // Plain <img>: tiny SVG icons gain nothing from next/image.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={icon}
          alt=""
          width={12}
          height={12}
          className="size-3 object-contain"
          onError={() => setIconMissing(true)}
        />
      )}
      {name}
    </li>
  );
}
