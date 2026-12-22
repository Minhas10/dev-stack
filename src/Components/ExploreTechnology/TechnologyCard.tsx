
import type { technology } from '../../types/technologyType';

type TechnologyCardProps = {
    technology: technology;
    isAdded: boolean;
    onAdd: (technology: technology) => void;
};

const TechnologyCard = ({ technology, isAdded, onAdd }: TechnologyCardProps) => {

    return (
        <div className='technology-card flex flex-col h-full min-h-85 p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300'>

            {/* Icon and Badge */}
            <div className='flex justify-between items-center'>
                <img
                    src={technology.icon}
                    alt={technology.name}
                    className='h-10 w-10 object-contain'
                />

                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    technology.badge === 'Popular'
                    ? 'bg-sky-50 text-sky-600'
                    : technology.badge === 'Fast'
                    ? 'bg-orange-50 text-orange-600'
                    : 'bg-emerald-50 text-emerald-600'
                }`}>
                    {technology.badge}
                </span>
            </div>

            {/* Technology Information */}
            <div className='mt-6'>
                <h2 className='text-xl font-bold text-gray-900'>
                    {technology.name}
                </h2>

                <p className='text-sm text-gray-500 leading-6 mt-2'>
                    {technology.description}
                </p>
            </div>

            {/* Technology Details */}
            <div className='flex justify-between items-center flex-wrap gap-2 mt-auto pt-5 border-t border-gray-100'>

                <span className='bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded-md'>
                    {technology.category}
                </span>

                <span className='text-xs text-gray-500'>
                    {technology.difficulty}
                </span>

                <span className='text-sm font-semibold text-gray-700'>
                    <span className='text-yellow-400'>★</span> {technology.rating}
                </span>
            </div>

            {/* Add to Stack Button */}
            <button
                onClick={() => onAdd(technology)}
                disabled={isAdded}
                className={`w-full mt-5 py-3 rounded-xl text-sm font-medium text-white transition-all duration-200 ${
                    isAdded
                    ? 'bg-emerald-600 cursor-not-allowed'
                    : 'bg-[#0B1020] hover:bg-gray-800 active:scale-[0.98]'
                }`}
            >
                {isAdded ? '✓ Added to Stack' : 'Add to Stack'}
            </button>

        </div>
    );
};

export default TechnologyCard;
