import type { Service } from '@/types/service.type'

import { AppointmentForm } from './AppointmentForm'
import type { AppointmentSettingsSubmitValues } from './appointment.schema'
import type { Appointment } from '@/features/booking/types/booking.types'

interface AppointmentsSettingsProps {
	appointment: Appointment
	services: Service[]
	isEditing: boolean
	isSaving: boolean
	formId: string
	onSubmit: (values: AppointmentSettingsSubmitValues) => void
}

export const AppointmentsSettings = ({
	appointment,
	services,
	isEditing,
	isSaving,
	formId,
	onSubmit
}: AppointmentsSettingsProps) => (
	<div className='space-y-6'>
		<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
			<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
				Запись
			</p>
			<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
				{appointment.name}
			</h2>
		</div>

		<AppointmentForm
			key={appointment.id}
			appointment={appointment}
			services={services}
			formId={formId}
			isEditing={isEditing}
			isSaving={isSaving}
			onSubmit={onSubmit}
		/>
	</div>
)
