export function Footer() {
    return (
        <footer className="py-6 text-center text-gray-500  text-sm md:text-base">
            <p>
                Todos direitos reservados © {new Date().getFullYear()} -
                <span className="hover:text-emerald-600 duration-300"> @eltonfx98</span>
            </p>
        </footer>
    )
}