import type { TableColumnsType } from 'antd'
import { Button } from 'antd'

import { useAdminAppointments } from '../../hooks/useAdminAppointments'
import { DataTable } from '../DataTable'

import type { Appointment } from '@/features/booking/types/booking.types'

const appointmentsColumns: TableColumnsType<Appointment> = [
	{
		key: 'name',
		dataIndex: 'name',
		title: 'Имя',
		sorter: (a, b) => a.name.localeCompare(b.name, 'ru')
	},
	{
		key: 'phone',
		dataIndex: 'phone',
		title: 'Телефон',
		sorter: (a, b) => a.phone.localeCompare(b.phone, 'ru')
	},

	{
		key: 'email',
		dataIndex: 'guestEmail',
		title: 'Почта',
		sorter: (a, b) =>
			(a.guestEmail ?? '').localeCompare(b.guestEmail ?? '', 'ru')
	},
	{
		key: 'show-more',
		title: 'Действия',
		fixed: 'right',
		render: (_, review) => (
			<Button
				type='link'
				onClick={() => setSelectedAppointment(review)}
				className='!font-semibold !text-[#ffe476] hover:!text-[#fff0a8]'
			>
				Подробнее
			</Button>
		)
	}
]
export const AppointmentsPage = () => {
	const { appointments, isLoading } = useAdminAppointments()

	return (
		<div>
			<h2>Записи</h2>
			<DataTable
				dataSource={appointments}
				columns={appointmentsColumns}
				rowKey='id'
				loading={isLoading}
				alwaysVisibleKeys={['name', 'phone', 'show-more']}
				defaultHiddenKeys={['email']}
			/>
		</div>
	)
}
