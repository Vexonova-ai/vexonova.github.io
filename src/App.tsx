import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Domains from "./components/Domains";
import TechStack from "./components/TechStack";
import Workflow from "./components/Workflow";
import GetInvolved from "./components/GetInvolved";
import Stats from "./components/Stats";
import TeamCta from "./components/TeamCta";
import Footer from "./components/Footer";
import Note from "./content/Note.mdx";

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Domains />
      <TechStack />
      <Workflow />

      <section className="section" id="note">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Built with MDX + TeX</span>
            <h2>Engineering Note</h2>
          </div>
          <div className="note-card prose">
            <Note />
          </div>
        </div>
      </section>

      <GetInvolved />
      <Stats />
      <TeamCta />
      <Footer />
    </>
  );
}
