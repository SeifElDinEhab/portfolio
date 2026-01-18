"use client";

import type React from "react";
import { useState } from "react";
import { Reorder } from "motion/react";
import type { JSX } from "react";

interface DraggableItem {
  id: string;
  component: JSX.Element;
}

export function NoCodeService() {
  const [items, setItems] = useState<DraggableItem[]>([
    {
      id: "header",
      component: (
        <div className="flex justify-between items-center p-4">
          <div className="h-2 min-[540px]:h-1 w-[11%] bg-neutral-200 rounded-full" />
          <div className="h-3 min-[540px]:h-2 w-[11%] bg-violet-200 rounded-full" />
        </div>
      ),
    },
    {
      id: "hero",
      component: (
        <div className="flex flex-col items-center gap-2 min-[540px]:gap-1 py-2">
          <div className="w-[22%] h-3 min-[540px]:h-2 bg-neutral-200 rounded-full mb-1" />
          <div className="w-[44%] h-2 min-[540px]:h-1 bg-neutral-200 rounded-full" />
          <div className="w-[28%] h-2 min-[540px]:h-1 bg-neutral-200 rounded-full" />
        </div>
      ),
    },
    {
      id: "visual",
      component: (
        <div className="flex justify-center items-center py-2">
          <div className="bg-neutral-200 rounded w-[57%] h-20" />
        </div>
      ),
    },
  ]);

  return (
    <li className="relative col-span-1 row-span-1 flex flex-col bg-neutral-100 rounded-2xl group">
      <div className="relative flex-1 service-mask p-7 pb-0">
        <div className="bg-white service-shadow rounded-lg h-full md:group-hover:translate-y-0 md:translate-y-3 transition-transform duration-[400ms] ease-in-out">
          <Reorder.Group
            as="div"
            axis="y"
            values={items}
            onReorder={setItems}
            className="h-full pt-1"
            layoutScroll
          >
            {items.map((item) => (
              <Reorder.Item
                key={item.id}
                value={item}
                as="div"
                className="relative cursor-grab active:cursor-grabbing rounded-lg"
                style={{ position: "relative" }}
                whileHover={{
                  scale: 0.95,
                  backgroundColor: "rgba(59, 130, 246, 0.05)",
                }}
                whileDrag={{
                  scale: 0.95,
                  opacity: 0.8,
                  zIndex: 10,
                  backgroundColor: "rgba(59, 130, 246, 0.1)",
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  backgroundColor: "rgba(0, 0, 0, 0)",
                }}
                transition={{
                  layout: {
                    type: "spring",
                    stiffness: 400,
                    damping: 30,
                    mass: 1,
                  },
                  scale: {
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  },
                  opacity: {
                    duration: 0.2,
                  },
                  backgroundColor: {
                    duration: 0.15,
                  },
                }}
                layout
              >
                {item.component}
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>
      </div>
      <div className="flex-none p-4 select-none">
        <h3 className="font-medium">No-code</h3>
        <p className="text-neutral-500 leading-tight text-sm">
          For marketing landing pages
        </p>
      </div>
    </li>
  );
}
