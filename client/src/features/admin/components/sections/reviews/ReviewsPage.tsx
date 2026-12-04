import { Button, type TableColumnsType } from 'antd'
import { useState } from 'react'

import type { Review } from '@/types/review.type'

import { DataTable } from '../../DataTable'
import { SettingsModal } from '../../SettingsModal'

import { ReviewSettings } from './ReviewSettings'
import { useReviews } from '@/pages/home/reviewSection/useReview'

const formatDate = (date: string) =>
	new Date(date).toLocaleDateString('ru-RU', {
		day: '2-digit',
		month: 'long',
		year: 'numeric'
	})

export const ReviewsPage = () => {
	const { reviews, isLoading } = useReviews()
	const [selectedReview, setSelectedReview] = useState<Review | null>(null)

	const columns: TableColumnsType<Review> = [
		{
			title: 'Автор',
			dataIndex: 'author',
			key: 'author',
			sorter: (a, b) => a.author.localeCompare(b.author, 'ru')
		},
		{
			title: 'Оценка',
			dataIndex: 'stars',
			key: 'stars',
			sorter: (a, b) => a.stars - b.stars,
			render: (stars: number) => `${stars} / 5`
		},
		{
			title: 'Дата',
			dataIndex: 'date',
			key: 'date',
			sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
			render: formatDate
		},
		{
			title: 'Отзыв',
			dataIndex: 'text',
			key: 'text',
			sorter: (a, b) => a.text.localeCompare(b.text, 'ru'),
			render: (text: string) =>
				text.length > 100 ? `${text.slice(0, 100)}…` : text
		},
		{
			title: 'Действия',
			key: 'actions',
			fixed: 'right',
			render: (_, review) => (
				<Button
					type='link'
					onClick={() => setSelectedReview(review)}
					className='!font-semibold !text-[#ffe476] hover:!text-[#fff0a8]'
				>
					Подробнее
				</Button>
			)
		}
	]

	return (
		<>
			<DataTable<Review>
				dataSource={reviews}
				columns={columns}
				rowKey='id'
				loading={isLoading}
				alwaysVisibleKeys={['actions']}
			/>

			<SettingsModal
				open={selectedReview !== null}
				onCancel={() => setSelectedReview(null)}
			>
				{selectedReview && <ReviewSettings review={selectedReview} />}
			</SettingsModal>
		</>
	)
}
