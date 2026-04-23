import { useNavigate } from 'react-router-dom'
import Button from './Button'

export default function HeroSection() {
    const navigate = useNavigate()

    return (
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
            <p className="text-xs tracking-[0.3em] uppercase text-orange-400 mb-4">
                Bem-vindo à
            </p>
            <h1 className="text-6xl font-black tracking-tight mb-4 leading-tight">
                AutoCenter <br />
                <span className="text-orange-400">Multimarcas</span>
            </h1>
            <p className="text-base text-white/60 mb-10 max-w-md">
                Carros selecionados para quem exige qualidade e estilo
            </p>
            <Button label="Ver Estoque" onClick={() => navigate('/estoque')} />
        </div>
    )
}