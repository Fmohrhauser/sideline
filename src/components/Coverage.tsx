import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { icon } from 'leaflet'
import { coverage } from '../data/coverage'
import logo from '../assets/logo.png'
import 'leaflet/dist/leaflet.css'
import './Coverage.css'

const sidelineIcon = icon({
  iconUrl: logo,
  iconSize: [48, 32],
  iconAnchor: [24, 16],
  popupAnchor: [0, -16],
  className: 'sideline-marker',
})

function Coverage() {
  return (
    <section className="coverage" id="coverage">
      <h2>Upcoming coverage</h2>

      <MapContainer
        bounds={[
        [40.35, -96.65],
        [43.55, -90.13],
        ]}
        boundsOptions={{ padding: [20, 20] }}
        zoomSnap={0.5}
        scrollWheelZoom={false}
        className="coverage-map"
    >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {coverage.map(game => (
          <Marker
            key={game.id}
            position={[game.lat, game.lng]}
            icon={sidelineIcon}
          >
            <Popup>
                <div className="game-popup">
                    <span className="game-sport">{game.sport}</span>
                    <h3>{game.matchup}</h3>

                    <p>{game.date} · {game.time}</p>
                    <p>{game.venue}</p>

                    <div className="popup-photographer">
                        <strong>{game.photographer}</strong>
                        <span>Sideline photographer</span>
                    </div>
                </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </section>
  )
}

export default Coverage