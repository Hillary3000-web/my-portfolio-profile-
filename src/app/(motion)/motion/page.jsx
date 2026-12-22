import Engine from '../../../wild/Engine'
import Menu from '../../../wild/Menu'
import Contact from '../../../wild/Contact'
import { Hero, Bands, About, Stack, Work, Ship, Footer } from '../../../wild/Sections'

export default function Home() {
  return (
    <>
      <Engine />
      <Menu />
      <main>
        <Hero />
        <Bands />
        <About />
        <Stack />
        <Work />
        <Ship />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
