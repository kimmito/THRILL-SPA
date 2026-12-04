import { Button, type TableColumnsType } from 'antd'
import { useState } from 'react'

import type { Staff } from '@/types/staff.type'

import { DataTable } from '../../DataTable'
import { SettingsModal } from '../../SettingsModal'

import { StaffSettings } from './StaffSettings'
import { useStaff } from '@/pages/home/staffSection/useStaff'

export const StaffPage = () => {
	const { staff, isLoading } = useStaff()
	const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null)
	const columns: TableColumnsType<Staff> = [
		{
			key: 'name',
			dataIndex: 'name',
			title: 'Имя',
			sorter: (a, b) => a.name.localeCompare(b.name, 'ru')
		},
		{
			key: 'role',
			dataIndex: 'role',
			title: 'Роль',
			sorter: (a, b) => a.role.localeCompare(b.role, 'ru')
		},
		{
			key: 'actions',
			title: 'Действия',
			fixed: 'right',
			render: (_, staff) => (
				<Button
					type='link'
					onClick={() => setSelectedStaff(staff)}
					className='!font-semibold !text-[#ffe476] hover:!text-[#fff0a8]'
				>
					Подробнее
				</Button>
			)
		}
	]

	return (
		<>
			<DataTable
				columns={columns}
				rowKey='id'
				loading={isLoading}
				dataSource={staff}
				alwaysVisibleKeys={['name', 'show-more']}
			/>
			<SettingsModal
				open={selectedStaff !== null}
				onCancel={() => setSelectedStaff(null)}
			>
				{selectedStaff && <StaffSettings staff={selectedStaff} />}
			</SettingsModal>
		</>
	)
}
