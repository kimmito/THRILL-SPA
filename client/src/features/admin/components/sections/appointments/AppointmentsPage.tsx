import { Button, Input, Popconfirm, Select, type TableColumnsType } from 'antd'
import { useMemo, useState } from 'react'

import { AppButton } from '@/components/ui/appButton/AppButton'

import { AdminTableLayout } from '../../AdminTableLayout'
import { DataTable } from '../../DataTable'
import { SettingsModal } from '../../SettingsModal'
import '../schedule/ScheduleCreateForm.css'

import { AppointmentCreateForm } from './AppointmentCreateForm'
import './AppointmentsPage.css'
import { AppointmentsSettings } from './AppointmentsSettings'
import {
	activeAppointmentStatuses,
	appointmentStatusLabels,
	appointmentStatusOptions,
	formatAppointmentDateTime
} from './appointment.constants'
import type { AppointmentSettingsSubmitValues } from './appointment.schema'
import { useAppointmentsMutation } from './useAppointmentsMutation'
import { useAdminAppointments } from '@/features/admin/hooks/useAdminAppointments'
import type {
	Appointment,
	AppointmentStatus
} from '@/features/booking/types/booking.types'
import { useServices } from '@/pages/home/servicesSection/hooks/useService'

export const AppointmentsPage = () => {
	const { appointments, isLoading, isError } = useAdminAppointments()
	const { services } = useServices()
	const {
		createAppointment,
		updateAppointment,
		updateAppointmentStatus,
		cancelAppointment
	} = useAppointmentsMutation()
	const [selectedAppointmentId, setSelectedAppointmentId] = useState<
		number | null
	>(null)
	const [isEditing, setIsEditing] = useState(false)
	const [isCreating, setIsCreating] = useState(false)
	const [searchValue, setSearchValue] = useState('')
	const [statusFilter, setStatusFilter] = useState<AppointmentStatus | 'ALL'>(
		'ALL'
	)

	const selectedAppointment =
		appointments.find(
			appointment => appointment.id === selectedAppointmentId
		) ?? null
	const isAppointmentBusy =
		updateAppointment.isPending ||
		updateAppointmentStatus.isPending ||
		cancelAppointment.isPending

	const closeModal = () => {
		setSelectedAppointmentId(null)
		setIsEditing(false)
	}

	const closeCreateModal = () => {
		setIsCreating(false)
	}

	const saveAppointment = (values: AppointmentSettingsSubmitValues) => {
		if (!selectedAppointment) return

		updateAppointment.mutate(
			{ appointmentId: selectedAppointment.id, data: values },
			{ onSuccess: closeModal }
		)
	}

	const addAppointment = (values: AppointmentSettingsSubmitValues) => {
		createAppointment.mutate(values, { onSuccess: closeCreateModal })
	}

	const cancelSelectedAppointment = () => {
		if (!selectedAppointment) return

		cancelAppointment.mutate(selectedAppointment.id, { onSuccess: closeModal })
	}

	const editAppointment = (appointment: Appointment) => {
		setSelectedAppointmentId(appointment.id)
		setIsEditing(false)
	}

	const filteredAppointments = useMemo(() => {
		const normalizedSearch = searchValue.trim().toLocaleLowerCase('ru')
		return appointments.filter(appointment => {
			if (statusFilter !== 'ALL' && appointment.status !== statusFilter) {
				return false
			}
			if (!normalizedSearch) return true

			return [
				appointment.name,
				appointment.phone,
				appointment.guestEmail ?? '',
				appointment.serviceNameSnapshot,
				appointment.staffNameSnapshot
			].some(value => value.toLocaleLowerCase('ru').includes(normalizedSearch))
		})
	}, [appointments, searchValue, statusFilter])

	const columns: TableColumnsType<Appointment> = [
		{
			key: 'startAt',
			dataIndex: 'startAt',
			title: 'Дата и время',
			render: (value: string, appointment) => (
				<div>
					<div>{formatAppointmentDateTime(value)}</div>
					<div className='text-xs opacity-70'>
						до{' '}
						{new Date(appointment.endAt).toLocaleTimeString('ru-RU', {
							hour: '2-digit',
							minute: '2-digit'
						})}
					</div>
				</div>
			),
			sorter: (a, b) => a.startAt.localeCompare(b.startAt)
		},
		{
			key: 'client',
			title: 'Клиент',
			render: (_, appointment) => (
				<div>
					<div>{appointment.name}</div>
					<div className='text-xs opacity-70'>{appointment.phone}</div>
				</div>
			),
			sorter: (a, b) => a.name.localeCompare(b.name, 'ru')
		},
		{
			key: 'service',
			dataIndex: 'serviceNameSnapshot',
			title: 'Услуга',
			sorter: (a, b) =>
				a.serviceNameSnapshot.localeCompare(b.serviceNameSnapshot, 'ru')
		},
		{
			key: 'staff',
			dataIndex: 'staffNameSnapshot',
			title: 'Мастер',
			sorter: (a, b) =>
				a.staffNameSnapshot.localeCompare(b.staffNameSnapshot, 'ru')
		},
		{
			key: 'status',
			dataIndex: 'status',
			title: 'Статус',
			render: (status: AppointmentStatus) => (
				<span
					className={`appointment-status-badge appointment-status-${status.toLowerCase()}`}
				>
					{appointmentStatusLabels[status]}
				</span>
			),
			filters: appointmentStatusOptions.map(({ value, label }) => ({
				text: label,
				value
			})),
			onFilter: (value, appointment) => appointment.status === value
		},
		{
			key: 'actions',
			title: 'Действия',
			fixed: 'right',
			render: (_, appointment) => (
				<div className='flex flex-col items-start gap-0.5'>
					{appointment.status === 'PENDING' && (
						<>
							<Button
								type='link'
								disabled={isAppointmentBusy}
								onClick={() =>
									updateAppointmentStatus.mutate({
										appointmentId: appointment.id,
										status: 'CONFIRMED'
									})
								}
								className='!h-7 !cursor-pointer !px-0 !py-0 !font-semibold !text-green-400 hover:!text-green-300'
							>
								Подтвердить
							</Button>
							<Popconfirm
								title='Отмена записи'
								description='Вы уверены, что хотите отменить эту запись?'
								onConfirm={() => cancelAppointment.mutate(appointment.id)}
								okText='Отменить'
								cancelText='Назад'
								okButtonProps={{
									danger: true,
									loading: cancelAppointment.isPending
								}}
								cancelButtonProps={{
									className:
										'!border-line !bg-dark !text-copy hover:!border-accent hover:!text-accent'
								}}
								color='#191526'
								styles={{
									container: {
										border: '1px solid #786a99',
										borderRadius: 8,
										boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)',
										padding: 15
									},
									title: { color: '#e8e8e8', fontWeight: 600 },
									content: { color: '#cccccc' }
								}}
							>
								<Button
									type='link'
									disabled={isAppointmentBusy}
									className='!h-7 !cursor-pointer !px-0 !py-0 !font-semibold !text-red-400 hover:!text-red-300'
								>
									Отменить
								</Button>
							</Popconfirm>
						</>
					)}
					<Button
						type='link'
						disabled={isAppointmentBusy}
						onClick={() => editAppointment(appointment)}
						className='!h-7 !cursor-pointer !px-0 !py-0 !font-semibold !text-[#ffe476] hover:!text-[#fff0a8]'
					>
						Изменить
					</Button>
				</div>
			)
		}
	]

	return (
		<div className='appointments-admin-page relative'>
			<AdminTableLayout
				title='Записи'
				action={
					<AppButton
						appVariant='outline'
						onClick={() => setIsCreating(true)}
						disabled={createAppointment.isPending}
					>
						Добавить
					</AppButton>
				}
				toolbar={
					<>
						<Input
							allowClear
							value={searchValue}
							onChange={event => setSearchValue(event.target.value)}
							placeholder='Поиск по клиенту, телефону, услуге или мастеру'
							className='appointment-filter-input w-full max-w-lg'
						/>
						<Select
							value={statusFilter}
							onChange={setStatusFilter}
							size='large'
							className='schedule-create-select min-w-56'
							classNames={{
								popup: { root: 'schedule-create-select-popup' }
							}}
							options={[
								{ value: 'ALL', label: 'Все статусы' },
								...appointmentStatusOptions
							]}
						/>
					</>
				}
			>
				{isError ? (
					<p className='py-8 text-center text-red-400'>
						Не удалось загрузить список записей.
					</p>
				) : (
					<DataTable<Appointment>
						dataSource={filteredAppointments}
						columns={columns}
						rowKey='id'
						loading={isLoading}
						alwaysVisibleKeys={['actions']}
					/>
				)}
			</AdminTableLayout>

			<SettingsModal
				open={selectedAppointmentId !== null}
				onCancel={closeModal}
				onEdit={() => setIsEditing(true)}
				onCancelEdit={() => setIsEditing(false)}
				onDelete={
					selectedAppointment &&
					activeAppointmentStatuses.includes(selectedAppointment.status)
						? cancelSelectedAppointment
						: undefined
				}
				isEditing={isEditing}
				isSaving={isAppointmentBusy}
				editFormId='appointment-settings-form'
				deleteTitle='Отмена записи'
				deleteDescription='Вы уверены, что хотите отменить эту запись?'
				deleteButtonText='Отменить'
				deleteConfirmText='Отменить запись'
			>
				{selectedAppointment && (
					<AppointmentsSettings
						key={selectedAppointment.id}
						appointment={selectedAppointment}
						services={services}
						onSubmit={saveAppointment}
						isEditing={isEditing}
						isSaving={isAppointmentBusy}
						formId='appointment-settings-form'
					/>
				)}
			</SettingsModal>

			<SettingsModal
				open={isCreating}
				onCancel={closeCreateModal}
				isCreating
				isEditing={isCreating}
				isSaving={createAppointment.isPending}
				editFormId='appointment-create-form'
			>
				{isCreating && (
					<AppointmentCreateForm
						services={services}
						onSubmit={addAppointment}
						isSaving={createAppointment.isPending}
						formId='appointment-create-form'
					/>
				)}
			</SettingsModal>
		</div>
	)
}
