
import React, { useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { useData } from '../DataContext';
import PackageCard from '../components/PackageCard';

const filterChips = [
    'Filters',
    'Dates',
    'Multi-day',
    'Day trips',
    'Tours on wheels',
    'Private tours',
    'Horse riding'
];

const Packages: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useLanguage();
    const { packages } = useData();

    const isInquiryMode = location.state?.inquiryMode;

    const list = useMemo(() => {
        return [...packages].sort((a, b) => {
            const order = { premium: 1, standard: 0 };
            return order[b.tier] - order[a.tier];
        });
    }, [packages]);

    const handleSelect = (id: string) => {
        navigate(`/my-package?id=${id}`, {
            state: {
                inquiryMode: isInquiryMode,
                inquiryDetails: location.state?.inquiryDetails
            }
        });
    };

    const visiblePackages = list.length > 0 ? list : [];

    const cardData = visiblePackages.map((pkg, index) => {
        const badgeByIndex = ['Top pick', 'New activity', 'Likely to sell out', 'Top pick'][index % 4] || 'Top pick';
        const rating = [4.7, 5.0, 4.8, 4.6][index % 4] ?? 4.7;
        const reviews = [2371, 412, 596, 952][index % 4] ?? 2371;

        // @ts-ignore
        const translatedTitle = t.packages?.[`${pkg.type}_${pkg.tier === 'premium' ? 'prem_' : ''}title`] || pkg.title;
        const duration = pkg.subtitle?.includes('Days') ? pkg.subtitle : `${pkg.itinerary?.length || 5} Days`;

        return {
            ...pkg,
            title: translatedTitle,
            duration,
            badge: badgeByIndex,
            rating,
            reviews
        };
    });

    return (
        <div className="min-h-screen bg-[#f3f5f8] text-[#0f172a]">
            {isInquiryMode && (
                <div className="sticky top-20 z-40 bg-[#f6c453] px-4 py-3 text-center text-sm font-bold text-[#1b1464] shadow-sm">
                    Please complete choosing your package to proceed with your inquiry.
                </div>
            )}

            <main className="mx-auto max-w-[1280px] px-4 pb-20 pt-28 md:px-6">
                <div className="rounded-[26px] border border-[#dfe6ee] bg-white/80 px-4 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.04)] backdrop-blur-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-4 text-[15px] font-medium text-[#475569]">
                            <button className="rounded-full bg-transparent px-2 py-1 text-[#1e293b]">Explore Almaty City</button>
                            <button className="rounded-full px-2 py-1 text-[#475569]">Places to see</button>
                            <button className="rounded-full px-2 py-1 text-[#475569]">Things to do</button>
                            <button className="rounded-full px-2 py-1 text-[#475569]">Trip inspiration</button>
                        </div>
                    </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                    {filterChips.map((chip, index) => (
                        <button
                            key={chip}
                            className={`rounded-full border px-4 py-2.5 text-[15px] font-medium transition ${
                                index === 0
                                    ? 'border-[#dfe6ee] bg-[#eef3f7] text-[#1f2937]'
                                    : 'border-[#dfe6ee] bg-white text-[#1f2937] shadow-sm'
                            }`}
                        >
                            {chip}
                        </button>
                    ))}

                    <div className="ml-auto flex items-center gap-3">
                        <button className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dfe6ee] bg-white text-[#1f2937] shadow-sm">
                            <span className="iconify text-xl" data-icon="solar:arrow-right-linear"></span>
                        </button>
                        <button className="inline-flex items-center gap-2 rounded-full bg-[#0b6dff] px-5 py-3 text-base font-semibold text-white shadow-[0_18px_35px_rgba(11,109,255,0.3)] transition hover:bg-[#075ae0]">
                            <span className="iconify text-lg" data-icon="solar:map-point-bold"></span>
                            Open map
                        </button>
                    </div>
                </div>

                <div className="mt-7 text-[15px] font-medium text-[#475569]">
                    271 results: <span className="text-[#1f2937]">Almaty City</span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {cardData.map((pkg) => (
                        <PackageCard
                            key={pkg.id}
                            id={pkg.id}
                            title={pkg.title}
                            image={pkg.image}
                            price={pkg.price}
                            priceLabel={pkg.priceLabel || 'Select'}
                            duration={pkg.duration}
                            tier={pkg.tier}
                            badge={pkg.badge}
                            rating={pkg.rating}
                            reviews={pkg.reviews}
                            onSelect={handleSelect}
                        />
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Packages;
