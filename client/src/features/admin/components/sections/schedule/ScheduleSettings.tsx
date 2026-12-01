import type { AdminScheduleRow } from '../../../hooks/useAdminSchedules'

interface ScheduleSettingsProps {
	schedule: AdminScheduleRow
	dayName: string
	formatTime: (minutes: number) => string
}

export const ScheduleSettings = ({
	schedule,
	dayName,
	formatTime
}: ScheduleSettingsProps) => (
	<div className='space-y-6'>
		<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
			<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
				Расписание
			</p>
			<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
				{schedule.staffName}
			</h2>
		</div>

		<dl className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
			<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
				<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
					День недели
				</dt>
				<dd className='mt-1 text-sm text-[#e8e8e8]'>{dayName}</dd>
			</div>
			<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
				<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
					Время работы
				</dt>
				<dd className='mt-1 text-lg font-semibold text-[#ffe476]'>
					{formatTime(schedule.startMinute)}–{formatTime(schedule.endMinute)}
				</dd>
			</div>
			<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
				<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
					ID расписания
				</dt>
				<dd className='mt-1 font-mono text-sm text-[#e8e8e8]'>
					{schedule.id}
				</dd>
			</div>
		</dl>
	</div>
)
