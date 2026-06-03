import { Nav } from "./components/nav"
import { Hero } from "./components/hero"
import { About } from "./components/about"
import { Experience } from "./components/experience"
import { Expertise } from "./components/expertise"
import { Contact } from "./components/contact"

export default function Home() {
  return (
    <main id="main-content" style={{ background: "#161d29" }}>
      <Nav />
      <Hero />
      <About />
      <Expertise />
      <Experience />
      <Contact />
    </main>
  )
}
