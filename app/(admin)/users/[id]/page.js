import { getUser } from "@/lib/api/users";
import Image from "next/image";
import Link from "next/link";
export async function generateMetadata({ params }) {
  const user = await getUser(params.id);
  return {
    title: `${user.name} - Campaign Lorem`,
    description: `Detail informasi untuk ${user.name}`,
  };
}
export default async function DetailUser({ params }) {
  const user = await getUser(params.id);

  return (
    <div className="p-4 max-w-[1200px] mx-auto">
      <Link href="/users">Back</Link>
      <Link href={`/users/${user.id}/edit`}>Edit</Link>
      {user.avatar && (
        <Image
          src={user.avatar}
          alt="My Profile Picture"
          width={300}
          height={300}
        />
      )}
      <h1 className="text-xl font-bold mb-2">Detail User</h1>
      <p>
        <strong>ID:</strong> {params.id}
      </p>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
    </div>
  );
}
