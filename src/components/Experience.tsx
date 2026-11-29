import { experiences, education, skillGroups, type TimelineItem } from '../data/user-data'

function Entry({ item }: { item: TimelineItem }) {
  return (
    <article className="job">
      <div className="job__head">
        <h4 className="job__company">{item.company}</h4>
        <span className="job__date">{item.date}</span>
      </div>
      <p className="job__role">{item.role}</p>
      <p className="job__place">{item.place}</p>
      {item.details.length > 0 && (
        <ul className="job__details">
          {item.details.map(d => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
    </article>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="cv" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="section-title">Experience</h2>

        <div className="cv__group">
          <h3 className="cv__heading">Work</h3>
          <div>
            {experiences.map(item => (
              <Entry key={item.company} item={item} />
            ))}
          </div>
        </div>

        <div className="cv__group">
          <h3 className="cv__heading">Education</h3>
          <div>
            {education.map(item => (
              <Entry key={item.company} item={item} />
            ))}
          </div>
        </div>

        <div className="cv__group">
          <h3 className="cv__heading">Skills</h3>
          <dl className="skills">
            {skillGroups.map(g => (
              <div key={g.name} className="skills__row">
                <dt className="skills__name">{g.name}</dt>
                <dd className="skills__items" style={{ margin: 0 }}>
                  {g.items.map(s => (
                    <span key={s}>{s}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
