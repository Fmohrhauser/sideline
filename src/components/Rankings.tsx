import './Rankings.css'
import { useState } from "react"
import { rankings } from "../data/rankings";

function Rankings({ preview = false}: { preview?: boolean}) {

    const [division, setDivision] = useState('4A')

    const filteredRankings = rankings.filter(
        team => team.division === division
    )

    const displayedRankings = preview
        ? filteredRankings.slice(0, 5)
        : filteredRankings

    return ( 
        <section className="rankings" id="rankings">
            <div className="rankings-header">
                <h2>Latest rankings</h2>
                <select
                    value={division}
                    onChange={event => setDivision(event.target.value)}
                >
                    <option value="4A">Class 4A</option>
                    <option value="3A">Class 3A</option>
                </select>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>School</th>
                        <th>Record</th>
                    </tr>
                </thead>

                <tbody>
                    {displayedRankings.map((team) => (
                        <tr key={team.rank}>
                        <td>{team.rank}</td>
                        <td>{team.school}</td>
                        <td>{team.record}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}

export default Rankings