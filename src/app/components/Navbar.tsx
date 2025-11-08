import Link from 'next/link';

export default function Navbar() {
    return (
        // MISE À JOUR : de 'bg-brand-green' à 'bg-[var(--brand-green)]'
        // MISE À JOUR : de 'text-brand-cream' à 'text-[var(--brand-cream)]'
        <nav className="sticky top-0 z-50 w-full bg-[var(--brand-green)] text-[var(--brand-cream)] shadow-md">
            <div className="container mx-auto flex items-center justify-between p-4">
                <Link href="/" className="text-2xl font-bold tracking-tight">
                    Le Shawarmiste
                </Link>
                <div className="flex gap-6">
                    {/* MISE À JOUR : de 'hover:text-brand-red' à 'hover:text-[var(--brand-red)]' */}
                    <Link href="/" className="text-lg hover:text-[var(--brand-red)] transition-colors">
                        Accueil
                    </Link>
                    <Link href="/menu" className="text-lg hover:text-[var(--brand-red)] transition-colors">
                        Menu
                    </Link>
                    <Link href="/contact" className="text-lg hover:text-[var(--brand-red)] transition-colors">
                        Contact
                    </Link>
                </div>
            </div>
        </nav>
    );
}