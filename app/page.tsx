import Image from "next/image";
import HomeLayout from "@/app/home/layout";
import HomePage from "@/app/home/page";
export default function Home() {
  return (
    <div className="">
      <HomeLayout>
        <HomePage />
      </HomeLayout>
    </div>
  );
}
