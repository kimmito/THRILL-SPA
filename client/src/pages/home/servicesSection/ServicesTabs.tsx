import { AppButton } from '@/components/ui/appButton/AppButton'

import type { Category } from '@/types/category.type'

type ServicesTabsProps = {
	ref: React.Ref<HTMLDivElement>
	categories: Category[]
	selectedCategory: number | null
	onSelectCategory: (categoryId: number) => void
	buttonRefs: React.RefObject<Record<number, HTMLDivElement | null>>
}

export const ServicesTabs = ({
	ref,
	categories,
	selectedCategory,
	onSelectCategory,
	buttonRefs
}: ServicesTabsProps) => {
	return (
		<div
			ref={ref}
			role='tablist'
			aria-label='Выбор услуги'
			className='mx-auto mb-10 flex w-371 justify-between max-md:mb-6 max-md:w-full max-md:grid max-md:grid-cols-2 max-md:gap-2'
		>
			{categories.map(category => (
				<div
					key={category.id}
					ref={node => {
						buttonRefs.current[category.id] = node
					}}
				>
					<AppButton
						role='tab'
						aria-selected={selectedCategory === category.id}
						onClick={() => onSelectCategory(category.id)}
						appVariant={selectedCategory === category.id ? 'active' : 'primary'}
						className='px-20 py-6 text-2xl! max-md:w-full max-md:px-2! max-md:py-3! max-md:text-base!'
					>
						{category.name}
					</AppButton>
				</div>
			))}
		</div>
	)
}
