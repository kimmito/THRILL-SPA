import type { TableColumnsType } from 'antd'

import { useAdminAppointments } from '../../hooks/useAdminAppointments'
import { DataTable } from '../DataTable'

import type { Appointment } from '@/features/booking/types/booking.types'

const appointmentsColumns: TableColumnsType<Appointment> = [
	{ key: 'name', dataIndex: 'name', title: 'Имя' },
	{ key: 'phone', dataIndex: 'phone', title: 'Телефон' },
	{ key: 'show-more', title: 'Подробнее', fixed: 'right' },
	{ key: 'email', dataIndex: 'guestEmail', title: 'Почта' }
]
export const AppointmentsPage = () => {
	const { appointments, isLoading } = useAdminAppointments()

	return (
		<div>
			<h2>Записи</h2>
			<DataTable
				dataSource={appointments}
				columns={appointmentsColumns}
				rowKey='key'
				loading={isLoading}
				alwaysVisibleKeys={['name', 'phone', 'show-more']}
				defaultHiddenKeys={['email']}
			/>
		</div>
	)
}
