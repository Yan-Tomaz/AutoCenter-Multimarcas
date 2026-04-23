import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import FeaturesSection from '../components/FeaturesSection'
import FeaturedCars from '../components/FeaturedCars'
import Footer from '../components/Footer'
import heroImg from '../assets/hero.jpg'

export default function Home() {
    return (
        <div className="relative w-full">

            {/* Hero */}
            <div className="relative h-screen overflow-hidden">
                <img src={heroImg} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" />
                <Navbar />
                <HeroSection />
            </div>

            <FeaturesSection />
            <FeaturedCars />
            <Footer />

        </div>
    )
}