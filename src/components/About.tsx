import { profile } from '../data/user-data'

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <div className="portrait">
          <img src={profile.photo} alt={`Portrait of ${profile.firstName} ${profile.lastName}`} loading="lazy" />
        </div>

        <div>
          <h2 id="about-title" className="about__statement">
            Engineer from Oran, now studying and building in Lille.
          </h2>
          <div className="about__body">
            <p>
              I’m a Software Engineer from the École Nationale Polytechnique d’Oran, where I
              finished second in my class. I’m now in the M1 MIAGE at Université de Lille.
            </p>
            <p>
              Over the past year I built two AI platforms for a startup, from prototype to production, and shipped
              Odoo modules and Power BI dashboards for an industrial company. My final-year project, a pharmaceutical
              chatbot, led to a paper published by Springer. I care about the parts users never see: clean service boundaries,
              sensible auth, and data that stays correct.
            </p>
          </div>
          <dl className="facts">
            <dt>Based in</dt>
            <dd>{profile.location}</dd>
            <dt>Languages</dt>
            <dd>{profile.languages}</dd>
            <dt>Outside work</dt>
            <dd>{profile.interests}</dd>
          </dl>
        </div>
      </div>
    </section>
  )
}
