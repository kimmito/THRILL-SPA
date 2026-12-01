import { Button, type TableColumnsType } from 'antd'
import { useMemo, useState } from 'react'

import type { Service } from '@/types/service.type'

import { DataTable } from '../../DataTable'
import { SettingsModal } from '../../SettingsModal'

import { ServicesSettings } from './ServiceSettings'
import { useCategory } from '@/pages/home/servicesSection/hooks/useCategory'
import { useServices } from '@/pages/home/servicesSection/hooks/useService'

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
	const { services, isLoading: isServicesLoading } = useServices()
	const { categories, isLoading: isCategoriesLoading } = useCategory()
	const [selectedService, setSelectedService] = useState<Service | null>(null)

	const categoryNames = useMemo(
		() => new Map(categories.map(category => [category.id, category.name])),
		[categories]
	)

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
			title: 'Действия',
			key: 'actions',
			fixed: 'right',
			render: (_, service) => (
				<Button
					type='link'
					onClick={() => setSelectedService(service)}
					className='!font-semibold !text-[#ffe476] hover:!text-[#fff0a8]'
				>
					Подробнее
				</Button>
			)
		}
	]

	return (
		<>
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

			<SettingsModal
				open={selectedService !== null}
				onCancel={() => setSelectedService(null)}
			>
				{selectedService && (
					<ServicesSettings
						service={selectedService}
						categoryNames={categoryNames}
					/>
				)}
			</SettingsModal>
		</>
	)
}
