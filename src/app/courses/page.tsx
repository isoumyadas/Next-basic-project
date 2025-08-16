import Image from "next/image";
import Link from "next/link";

export default async function Courses() {
  const req = await fetch(
    "https://mocki.io/v1/5332ea49-7009-47d3-a44e-05d2351a3d16"
  );
  const coursesData = await req.json();
  return (
    <div className="h-fit">
      <div className="flex flex-col gap-3 p-5">
        <h1 className="text-center font-bold text-3xl">All Courses</h1>

        <div className="flex flex-wrap gap-5 justify-center">
          {coursesData.map(
            (data: { image: string; title: string; id: string }) => (
              <div key={data.id} className="card w-96 card-xl shadow-xl">
                <div className="card-body flex flex-col gap-3 items-center">
                  <Image
                    src={data.image}
                    alt={data.title}
                    width={300}
                    height={300}
                  />
                  <h2 className="card-title">{data.title}</h2>
                  <div className="justify-center card-actions">
                    <button className="btn btn-success font-bold text-white">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
