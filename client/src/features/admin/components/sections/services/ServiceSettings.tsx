import type { AdminCategory } from '@/types/category.type'
import type { Service } from '@/types/service.type'

import { ServiceForm } from './ServiceForm'
import type { ServiceSubmitValues } from './service.schemas'

interface ServiceSettingsProps {
	service: Service | null
	categories: AdminCategory[]
	formId: string
	isCreating: boolean
	isEditing: boolean
	isSaving: boolean
	onSubmit: (values: ServiceSubmitValues) => void
}

export const ServicesSettings = ({
	service,
	categories,
	formId,
	isCreating,
	isEditing,
	isSaving,
	onSubmit
}: ServiceSettingsProps) => (
	<div className='space-y-6'>
		<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
			<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
				Услуга
			</p>
			<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
				{isCreating ? 'Новая услуга' : service?.name}
			</h2>
		</div>
		<ServiceForm
			service={service}
			categories={categories}
			formId={formId}
			onSubmit={onSubmit}
			isEditing={isEditing}
			isSaving={isSaving}
		/>
	</div>
)
