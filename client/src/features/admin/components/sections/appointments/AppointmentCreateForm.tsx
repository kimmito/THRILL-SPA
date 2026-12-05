import type { Service } from '@/types/service.type'

import { AppointmentForm } from './AppointmentForm'
import type { AppointmentSettingsSubmitValues } from './appointment.schema'

interface AppointmentCreateFormProps {
	services: Service[]
	isSaving: boolean
	formId: string
	onSubmit: (values: AppointmentSettingsSubmitValues) => void
}

export const AppointmentCreateForm = ({
	services,
	isSaving,
	formId,
	onSubmit
}: AppointmentCreateFormProps) => (
	<div className='space-y-6'>
		<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
			<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
				Записи
			</p>
			<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
				Новая запись
			</h2>
		</div>

		<AppointmentForm
			appointment={null}
			services={services}
			formId={formId}
			isEditing
			isSaving={isSaving}
			onSubmit={onSubmit}
		/>
	</div>
)
