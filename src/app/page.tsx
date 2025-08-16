import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function Home() {
  const req = await fetch(
    "https://mocki.io/v1/5332ea49-7009-47d3-a44e-05d2351a3d16"
  );
  const coursesData = await req.json();
  return (
    <div className="h-screen flex flex-col justify-evenly">
      <div className="flex flex-col gap-6">
        <h1 className="text-center text-4xl font-bold">LMS PRO</h1>
        <p className="text-center text-gray-600">
          LMSPro is a Web based Learning Management System (LMS) designed <br />
          to meet all your organizational training needs in a cost-effective
          manner.
        </p>
      </div>

      <div className="flex flex-col gap-7 items-center">
        <p className="font-bold text-xl">Explore Popluar Courses</p>

        <div className="w-3xl">
          <Carousel>
            <CarouselContent>
              <CarouselItem className="basis-1/3">
                {
                  <Image
                    src={coursesData[0].image}
                    alt="Python Programming Course"
                    width={300}
                    height={300}
                  />
                }
                {
                  <p className="text-center font-bold">
                    {coursesData[0].title}
                  </p>
                }
              </CarouselItem>
              <CarouselItem className="basis-1/3">
                {
                  <Image
                    src={coursesData[1].image}
                    alt="Java Programming Course"
                    width={300}
                    height={300}
                  />
                }
                {
                  <p className="text-center font-bold">
                    {coursesData[1].title}
                  </p>
                }
              </CarouselItem>
              <CarouselItem className="basis-1/3">
                {
                  <Image
                    src={coursesData[2].image}
                    alt="Javascript Programming Course"
                    width={300}
                    height={300}
                  />
                }
                {
                  <p className="text-center font-bold">
                    {coursesData[2].title}
                  </p>
                }
              </CarouselItem>
              <CarouselItem className="basis-1/3">
                {
                  <Image
                    src={coursesData[3].image}
                    alt="Javascript Programming Course"
                    width={300}
                    height={300}
                  />
                }
                {
                  <p className="text-center font-bold">
                    {coursesData[3].title}
                  </p>
                }
              </CarouselItem>
              <CarouselItem className="basis-1/3">
                {
                  <Image
                    src={coursesData[4].image}
                    alt="Javascript Programming Course"
                    width={300}
                    height={300}
                  />
                }
                {
                  <p className="text-center font-bold">
                    {coursesData[4].title}
                  </p>
                }
              </CarouselItem>
              <CarouselItem className="basis-1/3">
                {
                  <Image
                    src={coursesData[5].image}
                    alt="Javascript Programming Course"
                    width={300}
                    height={300}
                  />
                }
                {
                  <p className="text-center font-bold">
                    {coursesData[5].title}
                  </p>
                }
              </CarouselItem>
              <CarouselItem className="basis-1/3">
                {
                  <Image
                    src={coursesData[6].image}
                    alt="Javascript Programming Course"
                    width={300}
                    height={300}
                  />
                }
                {
                  <p className="text-center font-bold">
                    {coursesData[6].title}
                  </p>
                }
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>

        <Link href={"/courses"}>
          <Button>Explore All Courses</Button>
        </Link>
      </div>
    </div>
  );
}
