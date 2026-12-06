import type { AdminScheduleRow } from '../../../hooks/useAdminSchedules'

import { ScheduleSettingsForm } from './ScheduleSettingsForm'
import type { ScheduleSettingsSubmitValues } from './schedule.schemas'

interface ScheduleSettingsProps {
	schedule: AdminScheduleRow
	dayName: string
	formId: string
	formatTime: (minutes: number) => string
	onSubmit: (values: ScheduleSettingsSubmitValues) => void
	isEditing: boolean
	isSaving: boolean
}

export const ScheduleSettings = ({
	schedule,
	dayName,
	formId,
	formatTime,
	onSubmit,
	isEditing,
	isSaving
}: ScheduleSettingsProps) => {
	return (
		<div className='space-y-6'>
			<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
				<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
					Расписание
				</p>
				<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
					{schedule.staffName}
				</h2>
			</div>

			<div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<p className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						День недели
					</p>
					<p className='mt-1 text-sm text-[#e8e8e8]'>{dayName}</p>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<p className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						ID расписания
					</p>
					<p className='mt-1 font-mono text-sm text-[#e8e8e8]'>{schedule.id}</p>
				</div>
			</div>
			<ScheduleSettingsForm
				schedule={schedule}
				formId={formId}
				formatTime={formatTime}
				onSubmit={onSubmit}
				isEditing={isEditing}
				isSaving={isSaving}
			/>
		</div>
	)
}
