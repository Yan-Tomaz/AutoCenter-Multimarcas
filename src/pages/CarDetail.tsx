import { useParams, useNavigate } from 'react-router-dom'
import { cars } from '../data/cars'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function CarDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const car = cars.find((c) => c.id === Number(id))
    const hour = new Date().getHours()
    const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite'

    if (!car) {
        return (
            <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
                <p className="text-white/40">Veículo não encontrado.</p>
            </div>
        )
    }

    const whatsappMsg = `${greeting}! Tenho interesse no ${car.name} ${car.year} com ${car.km.toLocaleString('pt-BR')} km, anunciado por ${car.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}. Poderia me passar mais informações?`
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(whatsappMsg)}`

    return (
        <div className="min-h-screen bg-zinc-950">
            <div className="relative h-16 bg-zinc-900">
                <Navbar />
            </div>

            <div className="max-w-5xl mx-auto px-6 py-16">

                {/* Botão voltar */}
                <button
                    onClick={() => navigate('/estoque')}
                    className="text-white/40 text-sm hover:text-orange-400 transition mb-10 flex items-center gap-2"
                >
                    ← Voltar ao estoque
                </button>

                <div className="flex flex-col md:flex-row gap-12">

                    {/* Imagem */}
                    <div className="flex-1">
                        <img src={car.image} className="w-full rounded-2xl object-cover" />
                    </div>

                    {/* Detalhes */}
                    <div className="flex-1 flex flex-col gap-6">
                        <div>
                            <p className="text-orange-400 text-xs uppercase tracking-widest mb-1">{car.brand}</p>
                            <h1 className="text-white font-black text-4xl">{car.name}</h1>
                            <p className="text-white/40 text-sm mt-2">{car.year} • {car.km.toLocaleString('pt-BR')} km</p>
                        </div>

                        <p className="text-white/60 text-sm leading-relaxed">{car.description}</p>

                        {/* Especificações */}
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { label: 'Motor', value: car.specs.motor },
                                { label: 'Câmbio', value: car.specs.cambio },
                                { label: 'Combustível', value: car.specs.combustivel },
                                { label: 'Portas', value: `${car.specs.portas} portas` },
                            ].map((spec) => (
                                <div key={spec.label} className="bg-zinc-800 rounded-xl px-4 py-3">
                                    <p className="text-white/40 text-xs uppercase tracking-widest">{spec.label}</p>
                                    <p className="text-white font-semibold text-sm mt-1">{spec.value}</p>
                                </div>
                            ))}
                        </div>

                        <p className="text-orange-400 font-black text-3xl">
                            {car.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </p>


                        <a href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-orange-400 text-black text-sm font-bold px-10 py-3 rounded-full hover:bg-orange-300 transition duration-300 text-center"
                        >
                            Tenho interesse
                        </a>
                    </div>

                </div>
            </div>

            <Footer />
        </div >
    )
}