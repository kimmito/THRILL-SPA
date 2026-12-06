import type { AdminCategory } from '@/types/category.type'

import { CategoryForm } from './CategoryForm'
import type { CategorySubmitValues } from './category.schemas'

interface CategorySettingsProps {
	category: AdminCategory | null
	formId: string
	isCreating: boolean
	isEditing: boolean
	isSaving: boolean
	onSubmit: (values: CategorySubmitValues) => void
}

export const CategorySettings = ({
	category,
	formId,
	isCreating,
	isEditing,
	isSaving,
	onSubmit
}: CategorySettingsProps) => (
	<div className='space-y-6'>
		<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
			<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
				Категория услуги
			</p>
			<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
				{isCreating ? 'Новая категория' : category?.name}
			</h2>
		</div>
		<CategoryForm
			category={category}
			formId={formId}
			onSubmit={onSubmit}
			isEditing={isEditing}
			isSaving={isSaving}
		/>
	</div>
)
