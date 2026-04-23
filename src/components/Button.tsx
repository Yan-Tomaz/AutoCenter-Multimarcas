interface ButtonProps {
    label: string
    onClick?: () => void
}

export default function Button({ label, onClick }: ButtonProps) {
    return (
        <button
            onClick={onClick}
            className="bg-orange-400 text-black text-sm font-bold px-10 py-3 rounded-full hover:bg-orange-300 transition duration-300"
        >
            {label}
        </button>
    )
}