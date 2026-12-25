import { team } from '../data/team'
import './Team.css'

function Team() {
  return (
    <section className="team">
      <h1>Media Team</h1>

      <div className="team-grid">
        {team.map(member => (
          <article className="team-member" key={member.id}>
            <div className="member-photo"></div>

            <h2>{member.name}</h2>
            <p>{member.role}</p>
            <p>{member.location}</p>

            {member.instagram && (
              <a
                href={`https://www.instagram.com/${member.instagram}/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{member.instagram}
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Team