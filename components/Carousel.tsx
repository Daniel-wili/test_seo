import * as React from "react"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { url } from "inspector"

const image = [
    {
        id: 1,
        url: '/img_3.webp',
    },
    {
        id: 2,
        url: '/img_4.webp',
    },
    {
        id: 3,
        url: '/img_5.webp',
    },
    {
        id: 4,
        url: '/lion 7.webp',
    },
    {
        id: 5,
        url: '/eau.webp',
    },
]

export function CarouselSize() {
  return (
    <div className="w-full p-10">
        <Carousel
      opts={{
        align: "start",
      }}
      className="w-full p-2"
    >
      <CarouselContent>
        {image.map((item) => (
          <CarouselItem className="basis-1/2 lg:basis-1/3" key={item.id + 1}>
            <div className="w-full flex items-center justify-around gap-10">
              <img src={item.url} alt="images" className="object-cover" />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
    </div>
  )
}