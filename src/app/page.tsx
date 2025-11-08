import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
    return (
        <div>
            {/* Hero Section */}
            {/* MISE À JOUR : de 'bg-brand-green' à 'bg-[var(--brand-green)]' */}
            <div className="relative h-[60vh] min-h-[400px] w-full bg-[var(--brand-green)]">
                {/* TODO: N'oubliez pas d'ajouter 'hero.jpg' à votre dossier /public */}
                <Image
                    src="/hero.png"
                    alt="Ambiance du restaurant Le Shawarmiste"
                    layout="fill"
                    objectFit="cover"
                    objectPosition="center+32"
                    className="brightness-75"
                    priority
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                    <h1 className="text-5xl md:text-7xl font-extrabold drop-shadow-lg mb-4">
                        Le Goût Authentique du Liban
                    </h1>
                    <p className="text-xl md:text-2xl font-light drop-shadow-md mb-8">
                        Cuisine libanaise faite maison à Chavannes-près-Renens.
                    </p>
                    {/* MISE À JOUR : de 'bg-brand-red' à 'bg-[var(--brand-red)]' */}
                    <Link
                        href="/menu"
                        className="px-8 py-3 bg-[var(--brand-red)] text-white text-lg font-semibold rounded-full shadow-lg hover:bg-red-700 transition-all transform hover:scale-105"
                    >
                        Voir Notre Menu
                    </Link>
                </div>
            </div>

            {/* Welcome Section */}
            <section className="container mx-auto section-padding text-center">
                {/* MISE À JOUR : de 'text-brand-green' à 'text-[var(--brand-green)]' */}
                <h2 className="text-4xl font-bold text-[var(--brand-green)] mb-6">
                    Bienvenue chez Le Shawarmiste
                </h2>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Plongez au cœur des saveurs libanaises. De notre shawarma juteux
                    à nos mezzés frais, chaque plat est préparé avec passion
                    et des ingrédients de première qualité.
                </p>
            </section>
        </div>
    );
}