import Image from "next/image";
import Page from "@/app/navigation/home/page"
import { redirect } from "next/navigation";

export default function Home() {
  return (
    redirect("/navigation/home")
  );
}
