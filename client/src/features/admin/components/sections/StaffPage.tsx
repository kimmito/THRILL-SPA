import type { TableColumnsType } from 'antd'

import type { Staff } from '@/types/staff.type'

import { DataTable } from '../DataTable'

import { useStaff } from '@/pages/home/staffSection/useStaff'

const staffColumns: TableColumnsType<Staff> = [
	{ key: 'name', dataIndex: 'name', title: 'Имя' },
	{ key: 'role', dataIndex: 'role', title: 'Роль' },
	{ key: 'show-more', title: 'Подробнее', fixed: 'right' }
]

export const StaffPage = () => {
	const { staff, isLoading } = useStaff()

	return (
		<DataTable
			columns={staffColumns}
			rowKey='key'
			loading={isLoading}
			dataSource={staff}
			alwaysVisibleKeys={['name', 'show-more']}
		/>
	)
}
