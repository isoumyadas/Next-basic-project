import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";

export default function Header() {
  return (
    <>
      <header className="flex justify-between p-5">
        <div>
          <Link href={"/"}>
            <Avatar>
              <AvatarImage src="https://github.com/isoumyadas.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </Link>
        </div>

        <nav className="flex gap-4">
          <Link href={"/"} className="hover:text-gray-700 hover:underline">
            Home
          </Link>
          <Link
            href={"/courses"}
            className="hover:text-gray-700 hover:underline"
          >
            Courses
          </Link>
          <Link
            href={"/membership"}
            className="hover:text-gray-700 hover:underline"
          >
            Membership
          </Link>
        </nav>
      </header>
      <hr />
    </>
  );
}
