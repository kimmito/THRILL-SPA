import {
	Button,
	Checkbox,
	Dropdown,
	Table,
	type TableColumnsType,
	type TableProps
} from 'antd'
import { useMemo, useState } from 'react'

import { useDataTableStyles } from '../hooks/useDataTableStyles'

type DataTableProps<T extends object> = {
	dataSource: T[]
	columns: TableColumnsType<T>
	rowKey: TableProps<T>['rowKey']
	loading?: boolean
	pagination?: TableProps<T>['pagination']
	alwaysVisibleKeys?: string[]
	defaultHiddenKeys?: string[]
	showColumnSettings?: boolean
	tableProps?: Omit<TableProps<T>, 'columns' | 'dataSource' | 'rowKey'>
}

export const DataTable = <T extends object>({
	dataSource,
	columns: baseColumns,
	rowKey,
	loading,
	pagination,
	alwaysVisibleKeys = [],
	defaultHiddenKeys = [],
	tableProps
}: DataTableProps<T>) => {
	const { styles } = useDataTableStyles()
	const hideableColumnKeys = useMemo(
		() =>
			baseColumns
				.map(col => col.key)
				.filter((key): key is string => typeof key === 'string')
				.filter(key => !alwaysVisibleKeys.includes(key)),
		[baseColumns, alwaysVisibleKeys]
	)

	const [visibleKeys, setVisibleKeys] = useState<string[]>(() =>
		hideableColumnKeys.filter(key => !defaultHiddenKeys.includes(key))
	)

	const columns = useMemo(() => {
		return baseColumns.filter(col => {
			const key = col.key as string | undefined
			if (!key) return true
			if (col.fixed) return true
			if (alwaysVisibleKeys.includes(key)) return true
			return visibleKeys.includes(key)
		})
	}, [baseColumns, visibleKeys, alwaysVisibleKeys])

	const columnMenu = (
		<div className={styles.columnDropdown}>
			{baseColumns
				.filter(col => {
					const key = col.key as string | undefined
					return key && !alwaysVisibleKeys.includes(key)
				})
				.map(col => (
					<Checkbox
						key={col.key as string}
						checked={visibleKeys.includes(col.key as string)}
						onChange={e => {
							const key = col.key as string
							setVisibleKeys(prev =>
								e.target.checked ? [...prev, key] : prev.filter(k => k !== key)
							)
						}}
						style={{
							display: 'inline-flex',
							alignItems: 'center',
							gap: 8,
							width: '30%',
							margin: 0,
							padding: '5px 8px'
						}}
					>
						{col.title as string}
					</Checkbox>
				))}
		</div>
	)

	return (
		<div className='w-full min-w-0'>
			<div className={styles.columnControls}>
				<Dropdown popupRender={() => columnMenu} trigger={['click']}>
					<Button className='!h-11 !cursor-pointer !border-[#786a99] !bg-[#0e0c15] !px-5 !text-[15px] !font-semibold !text-[#e8e8e8] hover:!border-[#ffe476] hover:!text-[#ffe476]'>
						Настроить столбцы
					</Button>
				</Dropdown>
			</div>
			<div className={styles.customTable}>
				<Table<T>
					columns={columns}
					dataSource={dataSource}
					scroll={{ x: 'max-content', y: 'calc(100dvh - 24rem)' }}
					size='large'
					rowKey={rowKey}
					loading={loading}
					sortDirections={['ascend', 'descend']}
					locale={{
						triggerAsc: 'Сортировать по возрастанию',
						triggerDesc: 'Сортировать по убыванию',
						cancelSort: 'Сортировка сброшена'
					}}
					pagination={
						pagination ?? {
							className: styles.pagination,
							pageSize: 50,
							showTotal: total => `Всего: ${total}`
						}
					}
					{...tableProps}
				/>
			</div>
		</div>
	)
}
