import './Hero.css'
import { Link } from 'react-router-dom'

function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <h1>Iowa high school sports.</h1>
                <p>Rankings. Coverage. Photography.</p>
                <Link className="hero-button" to="/coverage">
                    Explore coverage
                </Link>
            </div>
        </section>
    )
}

export default Hero