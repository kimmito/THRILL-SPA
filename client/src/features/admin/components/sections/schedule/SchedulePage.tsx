import { Button, type TableColumnsType } from 'antd'
import { useState } from 'react'

import { AppButton } from '@/components/ui/appButton/AppButton'

import {
	type AdminScheduleRow,
	useAdminSchedules
} from '../../../hooks/useAdminSchedules'
import { AdminTableLayout } from '../../AdminTableLayout'
import { DataTable } from '../../DataTable'
import { SettingsModal } from '../../SettingsModal'

import { ScheduleCreateForm } from './ScheduleCreateForm'
import { ScheduleSettings } from './ScheduleSettings'
import { daysOfWeek } from './schedule.constants'
import type {
	ScheduleCreateSubmitValues,
	ScheduleSettingsSubmitValues
} from './schedule.schemas'
import { useScheduleMutation } from './useScheduleMutation'

const formatTime = (minutes: number) => {
	const hours = Math.floor(minutes / 60)
	const remainingMinutes = minutes % 60
	return `${String(hours).padStart(2, '0')}:${String(remainingMinutes).padStart(2, '0')}`
}

export const SchedulePage = () => {
	const { schedules, isLoading } = useAdminSchedules()
	const {
		createSchedule,
		isCreatingSchedule,
		updateSchedule,
		isUpdatingSchedule,
		deleteSchedule,
		isDeletingSchedule
	} = useScheduleMutation()
	const isScheduleBusy = isUpdatingSchedule || isDeletingSchedule
	const [selectedScheduleId, setSelectedScheduleId] = useState<number | null>(
		null
	)
	const [isEditing, setIsEditing] = useState(false)
	const [isCreating, setIsCreating] = useState(false)
	const selectedSchedule =
		schedules.find(schedule => schedule.id === selectedScheduleId) ?? null

	const closeModal = () => {
		setSelectedScheduleId(null)
		setIsEditing(false)
	}

	const saveSchedule = (values: ScheduleSettingsSubmitValues) => {
		if (!selectedSchedule) return

		updateSchedule(
			{
				staffId: selectedSchedule.staffId,
				scheduleId: selectedSchedule.id,
				data: values
			},
			{ onSuccess: closeModal }
		)
	}

	const removeSchedule = () => {
		if (!selectedSchedule) return

		deleteSchedule(
			{
				staffId: selectedSchedule.staffId,
				scheduleId: selectedSchedule.id
			},
			{ onSuccess: closeModal }
		)
	}

	const addSchedule = (values: ScheduleCreateSubmitValues) => {
		createSchedule(values, { onSuccess: () => setIsCreating(false) })
	}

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
					onClick={() => setSelectedScheduleId(schedule.id)}
					className='!font-semibold !text-[#ffe476] hover:!text-[#fff0a8]'
				>
					Изменить
				</Button>
			)
		}
	]

	return (
		<>
			<AdminTableLayout
				title='График работы'
				action={
					<AppButton
						appVariant='outline'
						onClick={() => setIsCreating(true)}
						disabled={isCreatingSchedule}
					>
						Добавить
					</AppButton>
				}
			>
				<DataTable<AdminScheduleRow>
					dataSource={schedules}
					columns={columns}
					rowKey='id'
					loading={isLoading}
					alwaysVisibleKeys={['actions']}
				/>
			</AdminTableLayout>

			<SettingsModal
				open={selectedScheduleId !== null}
				onCancel={closeModal}
				onEdit={() => setIsEditing(true)}
				onCancelEdit={() => setIsEditing(false)}
				onDelete={removeSchedule}
				isEditing={isEditing}
				isSaving={isScheduleBusy}
				editFormId='schedule-settings-form'
			>
				{selectedSchedule && (
					<ScheduleSettings
						key={selectedSchedule.id}
						schedule={selectedSchedule}
						dayName={
							daysOfWeek[selectedSchedule.dayOfWeek] ?? 'Неизвестный день'
						}
						formId='schedule-settings-form'
						formatTime={formatTime}
						onSubmit={saveSchedule}
						isEditing={isEditing}
						isSaving={isScheduleBusy}
					/>
				)}
			</SettingsModal>
			<SettingsModal
				open={!!isCreating}
				onCancel={() => setIsCreating(false)}
				isCreating
				isSaving={isCreatingSchedule}
				editFormId='schedule-create-form'
			>
				{isCreating && (
					<ScheduleCreateForm
						onSubmit={addSchedule}
						isSaving={isCreatingSchedule}
					/>
				)}
			</SettingsModal>
		</>
	)
}
