import { Button, type TableColumnsType } from 'antd'
import { useState } from 'react'

import {
	type AdminScheduleRow,
	useAdminSchedules
} from '../../../hooks/useAdminSchedules'
import { DataTable } from '../../DataTable'
import { SettingsModal } from '../../SettingsModal'

import { ScheduleSettings } from './ScheduleSettings'

const daysOfWeek = [
	'Воскресенье',
	'Понедельник',
	'Вторник',
	'Среда',
	'Четверг',
	'Пятница',
	'Суббота'
]

const formatTime = (minutes: number) => {
	const hours = Math.floor(minutes / 60)
	const remainingMinutes = minutes % 60
	return `${String(hours).padStart(2, '0')}:${String(remainingMinutes).padStart(2, '0')}`
}

export const SchedulePage = () => {
	const { schedules, isLoading } = useAdminSchedules()
	const [selectedSchedule, setSelectedSchedule] =
		useState<AdminScheduleRow | null>(null)

	const columns: TableColumnsType<AdminScheduleRow> = [
		{
			title: 'Сотрудник',
			dataIndex: 'staffName',
			key: 'staff',
			sorter: (a, b) => a.staffName.localeCompare(b.staffName, 'ru')
		},
		{
			title: 'День недели',
			dataIndex: 'dayOfWeek',
			key: 'day',
			sorter: (a, b) => a.dayOfWeek - b.dayOfWeek,
			render: (day: number) => daysOfWeek[day] ?? 'Неизвестный день'
		},
		{
			title: 'Начало',
			dataIndex: 'startMinute',
			key: 'start',
			render: formatTime,
			sorter: (a, b) => a.startMinute - b.startMinute
		},
		{
			title: 'Окончание',
			dataIndex: 'endMinute',
			key: 'end',
			render: formatTime,
			sorter: (a, b) => a.endMinute - b.endMinute
		},
		{
			title: 'Действия',
			key: 'actions',
			fixed: 'right',
			render: (_, schedule) => (
				<Button
					type='link'
					onClick={() => setSelectedSchedule(schedule)}
					className='!font-semibold !text-[#ffe476] hover:!text-[#fff0a8]'
				>
					Подробнее
				</Button>
			)
		}
	]

	return (
		<>
			<DataTable<AdminScheduleRow>
				dataSource={schedules}
				columns={columns}
				rowKey='id'
				loading={isLoading}
				alwaysVisibleKeys={['actions']}
			/>

			<SettingsModal
				open={selectedSchedule !== null}
				onCancel={() => setSelectedSchedule(null)}
			>
				{selectedSchedule && (
					<ScheduleSettings
						schedule={selectedSchedule}
						dayName={
							daysOfWeek[selectedSchedule.dayOfWeek] ?? 'Неизвестный день'
						}
						formatTime={formatTime}
					/>
				)}
			</SettingsModal>
		</>
	)
}
