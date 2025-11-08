export default function ContactPage() {
    const address = "Av. d'Epenex 1A, 1022 Chavannes-près-Renens";

    // MISE À JOUR : Retour à une URL d'intégration plus simple basée sur l'adresse.
    // L'URL précédente était correcte mais causait un problème d'affichage.
    const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

    return (
        // Utilisation de la classe 'section-padding' de votre globals.css
        <div className="container mx-auto section-padding">
            {/* MISE À JOUR : Utilisation de la variable CSS pour la couleur */}
            <h1 className="text-5xl font-extrabold text-center text-[var(--brand-green)] mb-12">
                Contactez-Nous
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* Info */}
                <div className="space-y-6">
                    <div>
                        {/* MISE À JOUR : Utilisation de la variable CSS pour la couleur */}
                        <h2 className="text-2xl font-bold text-[var(--brand-red)] mb-2">Adresse</h2>
                        <p className="text-lg text-gray-700">{address}</p>
                    </div>

                    <div>
                        {/* MISE À JOUR : Utilisation de la variable CSS pour la couleur */}
                        <h2 className="text-2xl font-bold text-[var(--brand-red)] mb-2">Téléphone</h2>
                        {/* MISE À JOUR : Utilisation de la variable CSS pour la couleur au survol */}
                        <a href="tel:0212195500" className="text-lg text-gray-700 hover:text-[var(--brand-red)] transition-colors">
                            021 219 55 00
                        </a>
                    </div>

                    <div>
                        {/* MISE À JOUR : Utilisation de la variable CSS pour la couleur */}
                        <h2 className="text-2xl font-bold text-[var(--brand-red)] mb-2">Email</h2>
                        {/* MISE À JOUR : Utilisation de la variable CSS pour la couleur au survol */}
                        <a href="mailto:info@le-shawarmiste.ch" className="text-lg text-gray-700 hover:text-[var(--brand-red)] transition-colors">
                            info@le-shawarmiste.ch
                        </a>
                    </div>

                    <div>
                        {/* MISE À JOUR : Horaires corrigés selon votre image */}
                        <h2 className="text-2xl font-bold text-[var(--brand-red)] mb-2">Horaires</h2>
                        <p className="text-lg text-gray-700">Lundi - Mercredi: 11:30 - 22:30</p>
                        <p className="text-lg text-gray-700">Jeudi - Vendredi: 11:30 - 23:30</p>
                        <p className="text-lg text-gray-700">Samedi: 11:30 - 23:00</p>
                        <p className="text-lg text-gray-700">Dimanche: 11:30 - 22:30</p>
                    </div>
                </div>

                {/* Map */}
                <div>
                    {/* MISE À JOUR : Utilisation de la variable CSS pour la couleur */}
                    <h2 className="text-2xl font-bold text-[var(--brand-red)] mb-4">Nous Trouver</h2>
                    <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
                        {/* MISE À JOUR : Utilisation de la nouvelle URL d'intégration (plus simple) */}
                        <iframe
                            src={mapEmbedUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>

            </div>
        </div>
    );
}