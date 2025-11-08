import React from 'react';

type MenuItemProps = {
    name: string;
    description?: string;
    price: string;
};

export default function MenuItem({ name, description, price }: MenuItemProps) {
    return (
        <div className="py-4">
            <div className="flex justify-between items-baseline gap-2">
                <h4 className="text-xl font-semibold">{name}</h4>
                <div className="flex-1 border-b border-dashed border-gray-300 mx-2"></div>
                {/* MISE À JOUR : de 'text-brand-red' à 'text-[var(--brand-red)]' */}
                <span className="text-xl font-bold text-[var(--brand-red)]">{price}</span>
            </div>
            {description && (
                <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
        </div>
    );
}