import type { AdminStaff } from '@/types/staff.type'
import type { Service } from '@/types/service.type'

import { StaffForm } from './StaffForm'
import type { StaffSubmitValues } from './staff.schemas'

interface StaffSettingsProps {
	staff: AdminStaff | null
	services: Service[]
	formId: string
	isCreating: boolean
	isEditing: boolean
	isSaving: boolean
	onSubmit: (values: StaffSubmitValues) => void
}

export const StaffSettings = ({
	staff,
	services,
	formId,
	isCreating,
	isEditing,
	isSaving,
	onSubmit
}: StaffSettingsProps) => (
	<div className='space-y-6'>
		<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
			<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
				Сотрудник
			</p>
			<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
				{isCreating ? 'Новый сотрудник' : staff?.name}
			</h2>
		</div>
		<StaffForm
			staff={staff}
			services={services}
			formId={formId}
			onSubmit={onSubmit}
			isEditing={isEditing}
			isSaving={isSaving}
		/>
	</div>
)
