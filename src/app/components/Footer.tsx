import Link from 'next/link';

export default function Footer() {
    return (
        // MISE À JOUR : Suppression de 'bg-brand-green' et 'text-brand-cream'
        // Ajout d'une bordure supérieure
        <footer className="w-full p-8 mt-16 border-t border-gray-300">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">

                {/* Column 1: About */}
                <div>
                    {/* MISE À JOUR : Utilisation de la couleur de texte par défaut (brand-green) */}
                    <h3 className="text-xl font-bold mb-2">Le Shawarmiste</h3>
                    {/* MISE À JOUR : Couleur de texte plus foncée */}
                    <p className="text-sm text-gray-700">Cuisine Libanaise Authentique</p>
                </div>

                {/* Column 2: Contact Info */}
                <div>
                    <h3 className="text-xl font-bold mb-2">Nous Trouver</h3>
                    {/* MISE À JOUR : Couleur de texte plus foncée */}
                    <p className="text-sm text-gray-700">Av. d'Epenex 1A</p>
                    <p className="text-sm text-gray-700">1022 Chavannes-près-Renens</p>
                    <p className="mt-2">
                        {/* MISE À JOUR : Utilisation des variables CSS pour les couleurs */}
                        <a href="tel:0212195500" className="text-gray-700 hover:text-[var(--brand-red)] transition-colors">
                            021 219 55 00
                        </a>
                    </p>
                </div>

                {/* Column 3: Links */}
                <div>
                    <h3 className="text-xl font-bold mb-2">Suivez-nous</h3>
                    <div className="flex justify-center md:justify-start gap-4">
                        {/* MISE À JOUR : Utilisation des variables CSS pour les couleurs */}
                        <a href="https://www.instagram.com/le.shawarmiste" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-700 hover:text-[var(--brand-red)] transition-colors">
                            Instagram
                        </a>
                        <a href="https://www.tiktok.com/@le.shawarmiste" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-700 hover:text-[var(--brand-red)] transition-colors">
                            TikTok
                        </a>
                        <a href="https://le-shawarmiste.ch/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-700 hover:text-[var(--brand-red)] transition-colors">
                            Site Web
                        </a>
                    </div>
                </div>
            </div>
            {/* MISE À JOUR : Couleur de texte plus foncée */}
            <div className="text-center text-gray-500 text-xs mt-8 border-t border-gray-300 pt-4">
                © {new Date().getFullYear()} Le Shawarmiste. Tous droits réservés.
            </div>
        </footer>
    );
}