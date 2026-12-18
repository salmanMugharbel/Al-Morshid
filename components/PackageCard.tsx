import React from 'react';

interface PackageCardProps {
    id: string;
    title: string;
    image: string;
    price: number;
    priceLabel: string;
    duration: string;
    tier: 'standard' | 'premium';
    badge?: string;
    rating?: number;
    reviews?: number;
    onSelect: (id: string) => void;
}

const PackageCard: React.FC<PackageCardProps> = ({
    id,
    title,
    image,
    price,
    priceLabel,
    duration,
    tier,
    badge,
    rating = 4.7,
    reviews = 2371,
    onSelect
}) => {
    return (
        <article className="group overflow-hidden rounded-[26px] border border-[#dfe6ee] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(15,23,42,0.10)]">
            <div className="relative h-[280px] overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {badge && (
                    <div className="absolute left-4 top-4 rounded-full bg-[#0A3E7A] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-lg">
                        {badge}
                    </div>
                )}

                <button
                    type="button"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/75 text-[#0f172a] shadow-lg backdrop-blur-md transition-colors hover:text-[#ef4444]"
                    aria-label="Save package"
                >
                    <span className="iconify text-xl" data-icon="solar:heart-bold"></span>
                </button>
            </div>

            <div className="p-5">
                <div className="mb-4 min-h-[96px]">
                    <h3 className="text-[18px] font-bold leading-[1.3] text-[#1f2a44]">
                        {title}
                    </h3>
                </div>

                <div className="mb-5 flex items-center gap-2 text-sm text-[#475569]">
                    <span className="text-[#f59e0b]">★</span>
                    <span className="font-semibold text-[#1f2937]">{rating.toFixed(1)}</span>
                    <span>({reviews.toLocaleString()})</span>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[#edf2f7] pt-4">
                    <div className="flex items-baseline gap-2 text-[15px] text-[#475569]">
                        <span className="font-semibold text-[#0f172a]">{tier === 'premium' ? 'From' : 'From'}</span>
                        <span className="text-[18px] font-bold text-[#0f172a]">${price}</span>
                    </div>

                    <button
                        type="button"
                        onClick={() => onSelect(id)}
                        className="rounded-full bg-[#f4f8ff] px-3 py-2 text-sm font-semibold text-[#0f172a] transition-all hover:bg-[#1d4ed8] hover:text-white"
                    >
                        {priceLabel}
                    </button>
                </div>
            </div>
        </article>
    );
};

export default PackageCard;
