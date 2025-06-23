import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-red-500 text-center grid grid-cols-[30%_70%]">
      <h1>Ini logo</h1>
      <ul className="flex gap-[20px]">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="#">Entry Data</Link>
        </li>
        <li>
          <Link href="#">Log Pemenang</Link>
        </li>
        <li>
          <Link href="#">List Hadiah</Link>
        </li>
        <li>
          <Link href="#">Generate Kode</Link>
        </li>
        <li>
          <Link href="#">Export</Link>
        </li>
        <li>
          <Link href="#">Settings</Link>
        </li>
        <li>
          <Link href="#">Logout</Link>
        </li>
      </ul>
    </header>
  );
}
