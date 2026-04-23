import { useNavigate } from 'react-router-dom'
import type { Car } from '../types/Car'

export default function CarCard({ car }: { car: Car }) {
    const navigate = useNavigate()

    return (
        <div
            onClick={() => navigate(`/carro/${car.id}`)}
            className="bg-zinc-800 rounded-2xl overflow-hidden hover:scale-105 transition duration-300 cursor-pointer"
        >
            <img src={car.image} className="w-full h-48 object-cover" />
            <div className="p-6">
                <h3 className="text-white font-bold text-lg">{car.name}</h3>
                <p className="text-white/40 text-sm mb-4">{car.year} • {car.km.toLocaleString('pt-BR')} km</p>
                <div className="flex gap-2 mb-4">
                    {car.colors.map((color) => (
                        <div
                            key={color}
                            className="w-5 h-5 rounded-full border-2 border-white/20"
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
                <p className="text-orange-400 font-black text-xl">
                    {car.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </p>
            </div>
        </div>
    )
}