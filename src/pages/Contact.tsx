import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'

const contactInfo = [
    { icon: FaPhone, label: 'Telefone', value: '(11) 99999-9999' },
    { icon: FaEnvelope, label: 'E-mail', value: 'contato@autocentermultimarcas.com.br' },
    { icon: FaMapMarkerAlt, label: 'Endereço', value: 'Rua das Flores, 123 — São Paulo, SP' },
    { icon: FaClock, label: 'Horário', value: 'Seg–Sex: 9h–18h | Sáb: 9h–13h' },
]

export default function Contact() {
    return (
        <div className="min-h-screen bg-zinc-950">
            <div className="relative h-16 bg-zinc-900">
                <Navbar />
            </div>

            <div className="max-w-6xl mx-auto px-6 py-16">
                <div className="text-center mb-16">
                    <p className="text-orange-400 text-xs uppercase tracking-widest mb-4">Fale conosco</p>
                    <h1 className="text-white font-black text-5xl">
                        Entre em <span className="text-orange-400">Contato</span>
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">

                    {/* Formulário */}
                    <div className="flex flex-col gap-4">
                        <h2 className="text-white font-bold text-xl mb-2">Envie uma mensagem</h2>
                        <input
                            type="text"
                            placeholder="Seu nome"
                            className="bg-zinc-800 text-white text-sm rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400 placeholder:text-white/30"
                        />
                        <input
                            type="email"
                            placeholder="Seu e-mail"
                            className="bg-zinc-800 text-white text-sm rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400 placeholder:text-white/30"
                        />
                        <input
                            type="tel"
                            placeholder="Seu telefone"
                            className="bg-zinc-800 text-white text-sm rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400 placeholder:text-white/30"
                        />
                        <textarea
                            placeholder="Sua mensagem"
                            rows={5}
                            className="bg-zinc-800 text-white text-sm rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400 placeholder:text-white/30 resize-none"
                        />
                        <button className="bg-orange-400 text-black font-bold text-sm px-10 py-3 rounded-full hover:bg-orange-300 transition duration-300">
                            Enviar mensagem
                        </button>
                    </div>

                    {/* Informações */}
                    <div className="flex flex-col gap-6">
                        <h2 className="text-white font-bold text-xl mb-2">Informações</h2>
                        {contactInfo.map(({ icon: Icon, label, value }) => (
                            <div key={label} className="flex items-start gap-4">
                                <div className="bg-zinc-800 p-3 rounded-xl">
                                    <Icon className="text-orange-400" size={18} />
                                </div>
                                <div>
                                    <p className="text-white/40 text-xs uppercase tracking-widest">{label}</p>
                                    <p className="text-white text-sm mt-1">{value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

                {/* Mapa */}
                <div className="rounded-2xl overflow-hidden h-80">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0!2d-46.6333!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjgiUyA0NsKwMzcnNTkuOSJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                    />
                </div>

            </div>

            <Footer />
        </div>
    )
}