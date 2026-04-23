import { cars } from '../data/cars'
import CarCard from './CarCard'

export default function FeaturedCars() {
    return (
        <section className="bg-zinc-950 py-20 px-6">
            <h2 className="text-center text-white text-3xl font-black mb-12">
                Estoque em <span className="text-orange-400">Destaque</span>
            </h2>
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {cars.slice(0, 3).map((car) => (
                    <CarCard key={car.id} car={car} />
                ))}
            </div>
        </section>
    )
}