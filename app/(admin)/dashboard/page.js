import { getUsers } from "@/lib/api/users";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
export const metadata = {
  title: "User - All Users",
  description: "lorem ipsum ",
};
export default async function UsersPage() {
  const users = await getUsers();
  return (
    <div className="mx-auto max-w-[1200px]">
      <h1 className="text-center text-[40px] font-bold py-[20px]">
        List user disini
      </h1>
      <Suspense fallback={<div>loading</div>}>
        <ul className="grid grid-cols-2 text-center mx-auto items-center lg:grid-cols-5">
          {users.map((u) => (
            <li key={u.id}>
              <Link href={`/users/${u.id}`}>
                {u.avatar && (
                  <Image
                    className="rounded-full"
                    src={u.avatar}
                    alt="My Profile Picture"
                    width={50}
                    height={50}
                    priority={true}
                  />
                )}
                {u.name}
              </Link>
            </li>
          ))}
        </ul>
      </Suspense>
    </div>
  );
}
