import { useQuery } from '@tanstack/react-query'
import { Button, type TableColumnsType, Tag } from 'antd'
import { useMemo, useState } from 'react'

import { AppButton } from '@/components/ui/appButton/AppButton'
import { CategoryService } from '@/services/category.service'
import { ServiceService } from '@/services/service.service'
import type { Service } from '@/types/service.type'

import { AdminTableLayout } from '../../AdminTableLayout'
import { DataTable } from '../../DataTable'
import { SettingsModal } from '../../SettingsModal'

import { ServicesSettings } from './ServiceSettings'
import type { ServiceSubmitValues } from './service.schemas'
import { useServiceMutation } from './useServiceMutation'

const SERVICE_FORM_ID = 'service-settings-form'
const priceFormatter = new Intl.NumberFormat('ru-RU', {
	style: 'currency',
	currency: 'RUB',
	maximumFractionDigits: 0
})

const formatDuration = (minutes: number) => {
	const hours = Math.floor(minutes / 60)
	const remainingMinutes = minutes % 60

	if (hours === 0) return `${remainingMinutes} мин.`
	if (remainingMinutes === 0) return `${hours} ч.`
	return `${hours} ч. ${remainingMinutes} мин.`
}

export const ServicesPage = () => {
	const {
		data: services = [],
		isLoading: isServicesLoading,
		isError: isServicesError
	} = useQuery({
		queryKey: ['admin', 'services'],
		queryFn: ServiceService.getAllForAdmin
	})
	const {
		data: categories = [],
		isLoading: isCategoriesLoading,
		isError: isCategoriesError
	} = useQuery({
		queryKey: ['admin', 'categories'],
		queryFn: CategoryService.getAllForAdmin
	})
	const { createService, updateService, deleteService } = useServiceMutation()
	const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null)
	const [isEditing, setIsEditing] = useState(false)
	const [isCreating, setIsCreating] = useState(false)
	const selectedService =
		services.find(service => service.id === selectedServiceId) ?? null
	const isSaving =
		createService.isPending || updateService.isPending || deleteService.isPending
	const categoryNames = useMemo(
		() => new Map(categories.map(category => [category.id, category.name])),
		[categories]
	)

	const closeEditModal = () => {
		setSelectedServiceId(null)
		setIsEditing(false)
	}
	const closeCreateModal = () => setIsCreating(false)

	const saveService = (values: ServiceSubmitValues) => {
		if (!selectedService) return
		updateService.mutate(
			{ serviceId: selectedService.id, data: values },
			{ onSuccess: closeEditModal }
		)
	}
	const addService = (values: ServiceSubmitValues) => {
		createService.mutate(values, { onSuccess: closeCreateModal })
	}
	const removeService = () => {
		if (!selectedService) return
		deleteService.mutate(selectedService.id, { onSuccess: closeEditModal })
	}

	const columns: TableColumnsType<Service> = [
		{
			title: 'Название',
			dataIndex: 'name',
			key: 'name',
			sorter: (a, b) => a.name.localeCompare(b.name, 'ru')
		},
		{
			title: 'Категория',
			dataIndex: 'categoryId',
			key: 'category',
			sorter: (a, b) =>
				(categoryNames.get(a.categoryId) ?? '').localeCompare(
					categoryNames.get(b.categoryId) ?? '',
					'ru'
				),
			render: (categoryId: number) => categoryNames.get(categoryId) ?? '-'
		},
		{
			title: 'Цена',
			dataIndex: 'price',
			key: 'price',
			sorter: (a, b) => a.price - b.price,
			render: (price: number) => priceFormatter.format(price)
		},
		{
			title: 'Длительность',
			dataIndex: 'durationMinutes',
			key: 'duration',
			sorter: (a, b) => a.durationMinutes - b.durationMinutes,
			render: (minutes: number) => formatDuration(minutes)
		},
		{
			title: 'Статус',
			key: 'status',
			render: (_, service) =>
				service.isActive ? (
					<Tag className='!m-0 !rounded-full !border-emerald-400/40 !bg-emerald-950/60 !px-3 !text-emerald-300'>
						Активна
					</Tag>
				) : (
					<Tag className='!m-0 !rounded-full !border-copy/30 !bg-dark !px-3 !text-copy'>
						Неактивна
					</Tag>
				)
		},
		{
			title: 'Действия',
			key: 'actions',
			fixed: 'right',
			render: (_, service) => (
				<Button
					type='link'
					disabled={isSaving}
					onClick={() => {
						setSelectedServiceId(service.id)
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
				title='Услуги'
				action={
					<AppButton
						appVariant='outline'
						onClick={() => setIsCreating(true)}
						disabled={isSaving || categories.length === 0}
					>
						Добавить
					</AppButton>
				}
			>
				{isServicesError || isCategoriesError ? (
					<p className='py-8 text-center text-red-400'>
						Не удалось загрузить список услуг.
					</p>
				) : (
					<DataTable<Service>
						dataSource={services}
						columns={columns}
						rowKey='id'
						loading={isCategoriesLoading || isServicesLoading}
						alwaysVisibleKeys={['actions']}
						tableProps={{
							rowClassName: service =>
								service.isActive ? '' : 'opacity-50 hover:opacity-70'
						}}
					/>
				)}
			</AdminTableLayout>

			<SettingsModal
				open={selectedService !== null}
				onCancel={closeEditModal}
				onEdit={() => setIsEditing(true)}
				onCancelEdit={() => setIsEditing(false)}
				onDelete={removeService}
				isEditing={isEditing}
				isSaving={isSaving}
				editFormId={SERVICE_FORM_ID}
				deleteTitle='Удаление услуги'
				deleteDescription='Удалить услугу? У услуги с записями удаление запрещено.'
			>
				{selectedService && (
					<ServicesSettings
						key={selectedService.id}
						service={selectedService}
						categories={categories}
						formId={SERVICE_FORM_ID}
						isCreating={false}
						isEditing={isEditing}
						isSaving={isSaving}
						onSubmit={saveService}
					/>
				)}
			</SettingsModal>

			<SettingsModal
				open={isCreating}
				onCancel={closeCreateModal}
				isCreating
				isSaving={createService.isPending}
				editFormId={SERVICE_FORM_ID}
			>
				{isCreating && (
					<ServicesSettings
						service={null}
						categories={categories}
						formId={SERVICE_FORM_ID}
						isCreating
						isEditing
						isSaving={createService.isPending}
						onSubmit={addService}
					/>
				)}
			</SettingsModal>
		</>
	)
}
