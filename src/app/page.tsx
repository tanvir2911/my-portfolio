import { Hero } from "@/lib/hero";
import { Work } from "@/lib/work";
import { About } from "@/lib/about";
import { Experience } from "@/lib/experience";
import { Stack } from "@/lib/stack";
import { Credentials } from "@/lib/credentials";
import { Contact } from "@/lib/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Stack />
      <Credentials />
      <Contact />
    </>
  );
}
