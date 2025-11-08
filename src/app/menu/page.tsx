import React from 'react'; // Import React, 'Image' n'est pas nécessaire pour <img>
import MenuItem from '../components/MenuItem';


export default function MenuPage() {
    return (
        <div className="container mx-auto section-padding">
            <h1 className="text-5xl font-extrabold text-center text-[var(--brand-green)] mb-12">
                Notre Menu
            </h1>

            {/* --- LA BOX (Highlighted) --- */}
            <section className="my-16 p-8 bg-[var(--brand-green)] text-brand-cream rounded-lg shadow-2xl text-center">
                <h2 className="text-4xl font-bold mb-6 text-[var(--brand-red)]">
                    Découvrez LA BOX!
                </h2>

                {/* MISE À JOUR : Ajout de flexbox pour aligner l'image et le texte */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-8 mt-12">
                    {/* Le bloc de texte (à gauche sur grand écran) */}
                    <div className="max-w-md w-full">

                        {/* --- MISE À JOUR : Box Shawarmiste mise en avant --- */}
                        <div className="relative border-2 border-[var(--brand-red)] bg-gray-800 bg-opacity-20 rounded-lg p-6 shadow-lg mb-8">

                            {/* --- Badge "IMMANQUABLE !" --- */}
                            <div className="absolute -top-5 -right-5 bg-[var(--brand-red)] text-white text-xl font-bold px-4 py-2 rounded-full shadow-lg transform rotate-12">
                                IMMANQUABLE !
                            </div>

                            <div className="text-left">
                                <h3 className="text-3xl font-semibold text-[var(--brand-red)]">La Box Shawarmiste</h3>
                                <p className="text-lg text-gray-300 mt-2">
                                    (2 sandwichs de votre choix, frites, 2 sauces)
                                </p>
                                <span className="text-4xl font-bold text-white mt-3 block">24.50.-</span>
                            </div>
                        </div>
                        {/* --- Fin de la box mise en avant --- */}

                        <div className="text-left py-4">
                            <h3 className="text-2xl font-semibold text-gray-100">La Box Falafel</h3> {/* Hérite de 'text-brand-cream' (clair) */}
                            <p className="text-lg text-gray-300"> {/* 'text-gray-300' (clair) */}
                                (2 sandwichs falafel, frites, 2 sauces)
                            </p>
                            <span className="text-2xl font-bold text-white mt-1 block">21.-</span> {/* 'text-white' (clair) */}
                        </div>
                    </div>

                    {/* L'image (à droite sur grand écran) */}
                    {/* MISE À JOUR : Remplacement de <Image> par <img> standard pour résoudre l'erreur.
                      Dans votre projet Next.js, vous devriez utiliser le composant <Image> de 'next/image'.
                    */}
                    <img
                        src="/la-box.png"
                        alt="La Box Shawarmiste"
                        width={400}
                        height={250}
                        className="rounded-md shadow-lg" // Suppression de mx-auto et mb-6 pour flexbox
                    />
                </div>
            </section>

            {/* --- Other Menu Sections --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* Sandwichs */}
                <section>
                    <h2 className="text-3xl font-bold text-[var(--brand-red)] mb-4 border-b-2 border-[var(--brand-red)] pb-2">
                        Sandwichs
                    </h2>
                    <MenuItem name="Shawarma Poulet" description="poulet, laitue, tomates, oignons, cornichons, navets, sauce toum ail" price="10.-" />
                    <MenuItem name="Shawarma Agneau" description="agneau, laitue, tomates, oignons, cornichons, navets, sauce tahini" price="12.-" />
                    <MenuItem name="Shawarma Mixte" description="poulet, agneau, laitue, tomates, oignons, cornichons, navets, sauce tahini" price="11.-" />
                    <MenuItem name="Falafel" description="falafel, laitue, tomates, oignons, cornichons, navets, sauce tahini" price="9.-" />
                    <MenuItem name="Kafta" description="viande hachée, laitue, tomates, oignons, cornichons, navets, hummus" price="11.-" />
                    {/* Add more sandwichs from menu... */}
                </section>

                {/* Plats */}
                <section>
                    <h2 className="text-3xl font-bold text-[var(--brand-red)] mb-4 border-b-2 border-[var(--brand-red)] pb-2">
                        Plats
                    </h2>
                    <MenuItem name="Shawarma Poulet" description="poulet, frites, cornichons, salade, hummus, toum" price="22.-" />
                    <MenuItem name="Shawarma Agneau" description="agneau, frites, cornichons, salade, hummus" price="24.-" />
                    <MenuItem name="Shawarma Mixte" description="agneau, poulet, frites, cornichons, salade, hummus, toum" price="24.-" />
                    <MenuItem name="Plat Végétarien" description="falafels, tabboulé, feuilles de vigne, labné, baba ghannouj, hummus" price="20.-" />
                    <MenuItem name="Kafta" description="viande hachée, frites, cornichons, salade, hummus, toum" price="22.-" />
                    {/* Add more plats from menu... */}
                </section>

                {/* Mezzé Froids */}
                <section>
                    <h2 className="text-3xl font-bold text-[var(--brand-red)] mb-4 border-b-2 border-[var(--brand-red)] pb-2">
                        Mezzé Froids
                    </h2>
                    <MenuItem name="Hummus" price="9.-" />
                    <MenuItem name="Baba Ghannouj" description="caviar d'aubergine" price="9.-" />
                    <MenuItem name="Labné" description="fromage frais libanais" price="9.-" />
                    <MenuItem name="Feuilles de vignes farcies" description="(9 pcs)" price="9.-" />
                    <MenuItem name="Fattouch" description="salade de crudités, croutons libanais" price="9.-" />
                    <MenuItem name="Tabboulé" description="salade de persil, menthe, tomate, boulgour" price="9.-" />
                </section>

                {/* Mezzé Chauds */}
                <section>
                    <h2 className="text-3xl font-bold text-[var(--brand-red)] mb-4 border-b-2 border-[var(--brand-red)] pb-2">
                        Mezzé Chauds
                    </h2>
                    <MenuItem name="Frites Skin-on Maison" price="6.-" />
                    <MenuItem name="Batata Harra" description="pommes de terre épicées" price="8.-" />
                    <MenuItem name="Makanek" description="saucisses douces" price="10.-" />
                    <MenuItem name="Kibbé" description="(1 pc, galette de viande hachée)" price="3.-" />
                    <MenuItem name="Falafel" description="(1 pc)" price="1.50" />
                    {/* Add more mezzé chauds from menu... */}
                </section>
            </div>
        </div>
    );
}