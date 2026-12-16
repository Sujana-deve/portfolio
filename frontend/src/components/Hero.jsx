import './hero.css'
import PhotoSwitcher from './PhotoSwitcher'

export default function Hero() {
  return (
    <section className="hx" id="home">
      <div className="hx-grid">
        <div className="hx-copy">
          <h1 className="hx-name" aria-label="Sujana Sharma">
            <span><i>Sujana</i></span>
            <span><i>Sharma</i></span>
          </h1>
          <p className="hx-role">Web developer &amp; programmer</p>
          <p className="hx-intro">
            I build web projects using Python and Django for backend systems, combined with React
            for clean interfaces. I enjoy writing scripts to handle data tasks and automating
            repetitive routines.
          </p>
          <div className="hx-actions">
            <a className="hx-btn hx-btn--solid" href="#projects">See my projects</a>
            <a className="hx-btn" href="#contact">Get in touch</a>
          </div>
        </div>
        <PhotoSwitcher />
      </div>
    </section>
  )
}