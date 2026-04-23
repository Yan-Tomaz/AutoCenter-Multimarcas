import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { stats, team } from '../data/about'

const values = [
    { icon: '🤝', title: 'Transparência', description: 'Negociações claras e honestas do início ao fim.' },
    { icon: '🏆', title: 'Qualidade', description: 'Cada veículo passa por inspeção rigorosa antes de entrar no estoque.' },
    { icon: '❤️', title: 'Compromisso', description: 'Nosso objetivo é encontrar o carro certo para cada cliente.' },
]

export default function About() {
    return (
        <div className="min-h-screen bg-zinc-950">

            {/* Hero com imagem de fundo */}
            <div className="relative h-16 bg-zinc-900">
                <Navbar />
            </div>

            <section className="max-w-5xl mx-auto px-6 py-20 text-center">
                <p className="text-orange-400 text-xs uppercase tracking-widest mb-4">Quem somos</p>
                <h1 className="text-white font-black text-5xl mb-6">
                    Mais de 15 anos <br />
                    <span className="text-orange-400">conectando pessoas</span> a carros
                </h1>
                <p className="text-white/50 text-base max-w-xl mx-auto leading-relaxed">
                    A AutoCenter Multimarcas nasceu da paixão por automóveis e do compromisso com a transparência.
                    Desde 2009, ajudamos milhares de clientes a encontrar o veículo ideal com segurança e confiança.
                </p>
            </section>

            {/* Números */}
            <section className="bg-zinc-900 py-16 px-6">
                <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                            <p className="text-orange-400 font-black text-4xl">{stat.value}</p>
                            <p className="text-white/40 text-sm mt-2">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Valores */}
            <section className="max-w-5xl mx-auto px-6 py-20">
                <h2 className="text-white font-black text-3xl text-center mb-12">
                    Nossos <span className="text-orange-400">Valores</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((value) => (
                        <div key={value.title} className="bg-zinc-900 rounded-2xl p-8 text-center hover:bg-zinc-800 transition">
                            <div className="text-4xl mb-4">{value.icon}</div>
                            <h3 className="text-white font-bold text-lg mb-2">{value.title}</h3>
                            <p className="text-white/50 text-sm">{value.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Equipe */}
            <section className="bg-zinc-900 py-20 px-6">
                <h2 className="text-white font-black text-3xl text-center mb-12">
                    Nossa <span className="text-orange-400">Equipe</span>
                </h2>
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    {team.map((member) => (
                        <div
                            key={member.name}
                            className="bg-zinc-800 rounded-2xl p-8 text-center hover:bg-zinc-700 hover:scale-105 transition duration-300"
                        >
                            <img
                                src={member.image}
                                className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-2 border-orange-400"
                            />
                            <h3 className="text-white font-bold text-lg">{member.name}</h3>
                            <p className="text-orange-400 text-sm">{member.role}</p>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    )
}