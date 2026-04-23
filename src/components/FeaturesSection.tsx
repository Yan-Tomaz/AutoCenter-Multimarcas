import { features } from '../data/features'

export default function FeaturesSection() {
    return (
        <section className="bg-zinc-900 py-20 px-6">
            <h2 className="text-center text-white text-3xl font-black mb-12">
                Por que nos <span className="text-orange-400">escolher?</span>
            </h2>
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature) => (
                    <div key={feature.title} className="bg-zinc-800 rounded-2xl p-8 text-center hover:bg-zinc-700 transition">
                        <div className="text-4xl mb-4">{feature.icon}</div>
                        <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
                        <p className="text-white/50 text-sm">{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}