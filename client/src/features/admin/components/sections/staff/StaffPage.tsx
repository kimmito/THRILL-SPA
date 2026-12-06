import { useQuery } from '@tanstack/react-query'
import { Button, type TableColumnsType, Tag } from 'antd'
import { useState } from 'react'

import { AppButton } from '@/components/ui/appButton/AppButton'
import { ServiceService } from '@/services/service.service'
import { StaffService } from '@/services/staff.service'
import type { AdminStaff } from '@/types/staff.type'

import { AdminTableLayout } from '../../AdminTableLayout'
import { DataTable } from '../../DataTable'
import { SettingsModal } from '../../SettingsModal'

import { StaffSettings } from './StaffSettings'
import type { StaffSubmitValues } from './staff.schemas'
import { useStaffMutation } from './useStaffMutation'

const STAFF_FORM_ID = 'staff-settings-form'

export const StaffPage = () => {
	const {
		data: staff = [],
		isLoading,
		isError
	} = useQuery({
		queryKey: ['admin', 'staff'],
		queryFn: StaffService.getAllForAdmin
	})
	const {
		data: services = [],
		isLoading: isServicesLoading,
		isError: isServicesError
	} = useQuery({
		queryKey: ['admin', 'services'],
		queryFn: ServiceService.getAllForAdmin
	})
	const { createStaff, updateStaff, deleteStaff } = useStaffMutation()
	const [selectedStaffId, setSelectedStaffId] = useState<number | null>(null)
	const [isEditing, setIsEditing] = useState(false)
	const [isCreating, setIsCreating] = useState(false)
	const selectedStaff =
		staff.find(member => member.id === selectedStaffId) ?? null
	const isSaving =
		createStaff.isPending || updateStaff.isPending || deleteStaff.isPending

	const closeEditModal = () => {
		setSelectedStaffId(null)
		setIsEditing(false)
	}
	const closeCreateModal = () => setIsCreating(false)

	const saveStaff = (values: StaffSubmitValues) => {
		if (!selectedStaff) return
		updateStaff.mutate(
			{ staffId: selectedStaff.id, data: values },
			{ onSuccess: closeEditModal }
		)
	}
	const addStaff = (values: StaffSubmitValues) => {
		createStaff.mutate(values, { onSuccess: closeCreateModal })
	}
	const removeStaff = () => {
		if (!selectedStaff) return
		deleteStaff.mutate(selectedStaff.id, { onSuccess: closeEditModal })
	}

	const columns: TableColumnsType<AdminStaff> = [
		{
			title: 'Имя',
			dataIndex: 'name',
			key: 'name',
			sorter: (a, b) => a.name.localeCompare(b.name, 'ru')
		},
		{
			title: 'Должность',
			dataIndex: 'role',
			key: 'role',
			sorter: (a, b) => a.role.localeCompare(b.role, 'ru')
		},
		{
			title: 'Услуги',
			key: 'services',
			sorter: (a, b) =>
				a.services
					.map(service => service.name)
					.join(', ')
					.localeCompare(
						b.services.map(service => service.name).join(', '),
						'ru'
					),
			render: (_, member) =>
				member.services.length
					? member.services.map(service => service.name).join(', ')
					: 'Не указаны'
		},
		{
			title: 'Статус',
			key: 'status',
			render: (_, member) =>
				member.isActive ? (
					<Tag className='!m-0 !rounded-full !border-emerald-400/40 !bg-emerald-950/60 !px-3 !text-emerald-300'>
						Активен
					</Tag>
				) : (
					<Tag className='!m-0 !rounded-full !border-copy/30 !bg-dark !px-3 !text-copy'>
						Неактивен
					</Tag>
				)
		},
		{
			title: 'Действия',
			key: 'actions',
			fixed: 'right',
			render: (_, member) => (
				<Button
					type='link'
					disabled={isSaving || isServicesLoading}
					onClick={() => {
						setSelectedStaffId(member.id)
						setIsEditing(false)
					}}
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
				title='Сотрудники'
				action={
					<AppButton
						appVariant='outline'
						onClick={() => setIsCreating(true)}
						disabled={isSaving || isServicesLoading || isServicesError}
					>
						Добавить
					</AppButton>
				}
			>
				{isError || isServicesError ? (
					<p className='py-8 text-center text-red-400'>
						Не удалось загрузить список сотрудников или услуг.
					</p>
				) : (
					<DataTable<AdminStaff>
						columns={columns}
						rowKey='id'
						loading={isLoading}
						dataSource={staff}
						alwaysVisibleKeys={['actions']}
						tableProps={{
							rowClassName: member =>
								member.isActive ? '' : 'opacity-50 hover:opacity-70'
						}}
					/>
				)}
			</AdminTableLayout>

			<SettingsModal
				open={selectedStaff !== null}
				onCancel={closeEditModal}
				onEdit={() => setIsEditing(true)}
				onCancelEdit={() => setIsEditing(false)}
				onDelete={removeStaff}
				isEditing={isEditing}
				isSaving={isSaving}
				editFormId={STAFF_FORM_ID}
				deleteTitle='Удаление сотрудника'
				deleteDescription='Удалить сотрудника? У сотрудника с записями удаление запрещено.'
			>
				{selectedStaff && (
					<StaffSettings
						key={selectedStaff.id}
						staff={selectedStaff}
						services={services}
						formId={STAFF_FORM_ID}
						isCreating={false}
						isEditing={isEditing}
						isSaving={isSaving}
						onSubmit={saveStaff}
					/>
				)}
			</SettingsModal>

			<SettingsModal
				open={isCreating}
				onCancel={closeCreateModal}
				isCreating
				isSaving={createStaff.isPending}
				editFormId={STAFF_FORM_ID}
			>
				{isCreating && (
					<StaffSettings
						staff={null}
						services={services}
						formId={STAFF_FORM_ID}
						isCreating
						isEditing
						isSaving={createStaff.isPending}
						onSubmit={addStaff}
					/>
				)}
			</SettingsModal>
		</>
	)
}
