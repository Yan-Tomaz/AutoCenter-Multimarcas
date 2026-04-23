import { useState } from 'react'
import { cars } from '../data/cars'
import CarCard from '../components/CarCard'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Stock() {
    const [brand, setBrand] = useState('')
    const [maxPrice, setMaxPrice] = useState(600000)
    const [minYear, setMinYear] = useState(2019)
    const [maxKm, setMaxKm] = useState(100000)

    const brands = [...new Set(cars.map((c) => c.brand))]

    const filtered = cars.filter((car) => {
        return (
            (brand === '' || car.brand === brand) &&
            car.price <= maxPrice &&
            car.year >= minYear &&
            car.km <= maxKm
        )
    })

    return (
        <div className="min-h-screen bg-zinc-950">
            <div className="relative h-16 bg-zinc-900">
                <Navbar />
            </div>

            <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-10">

                {/* Filtros */}
                <aside className="w-full md:w-64 shrink-0 flex flex-col gap-6">
                    <h2 className="text-white font-black text-xl">Filtros</h2>

                    {/* Marca */}
                    <div>
                        <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">Marca</label>
                        <select
                            value={brand}
                            onChange={(e) => setBrand(e.target.value)}
                            className="w-full bg-zinc-800 text-white text-sm rounded-lg px-4 py-2 outline-none"
                        >
                            <option value="">Todas</option>
                            {brands.map((b) => (
                                <option key={b} value={b}>{b}</option>
                            ))}
                        </select>
                    </div>

                    {/* Preço */}
                    <div>
                        <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">
                            Preço até {maxPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </label>
                        <input
                            type="range" min={50000} max={600000} step={5000}
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(Number(e.target.value))}
                            className="w-full accent-orange-400"
                        />
                    </div>

                    {/* Ano */}
                    <div>
                        <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">
                            Ano a partir de {minYear}
                        </label>
                        <input
                            type="range" min={2019} max={2024} step={1}
                            value={minYear}
                            onChange={(e) => setMinYear(Number(e.target.value))}
                            className="w-full accent-orange-400"
                        />
                    </div>

                    {/* Quilometragem */}
                    <div>
                        <label className="text-white/50 text-xs uppercase tracking-widest mb-2 block">
                            Até {maxKm.toLocaleString('pt-BR')} km
                        </label>
                        <input
                            type="range" min={0} max={100000} step={1000}
                            value={maxKm}
                            onChange={(e) => setMaxKm(Number(e.target.value))}
                            className="w-full accent-orange-400"
                        />
                    </div>
                </aside>

                {/* Grid de carros */}
                <div className="flex-1">
                    <p className="text-white/40 text-sm mb-6">{filtered.length} veículo(s) encontrado(s)</p>
                    {filtered.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filtered.map((car) => (
                                <CarCard key={car.id} car={car} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-white/30 text-center mt-20">Nenhum veículo encontrado.</p>
                    )}
                </div>

            </div>

            <Footer />
        </div>
    )
}   