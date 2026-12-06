import { EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import { Button, type TableColumnsType, Tag } from 'antd'
import { useState } from 'react'

import { AppButton } from '@/components/ui/appButton/AppButton'

import type { Review } from '@/types/review.type'

import { ReviewsService, reviewQueryKeys } from '@/services/reviews.service'

import { AdminTableLayout } from '../../AdminTableLayout'
import { DataTable } from '../../DataTable'
import { SettingsModal } from '../../SettingsModal'

import { ReviewSettings } from './ReviewSettings'
import type { ReviewSubmitValues } from './review.schemas'
import { useReviewMutation } from './useReviewMutation'

const REVIEW_FORM_ID = 'review-settings-form'

const formatDate = (date: string) =>
	new Date(date).toLocaleDateString('ru-RU', {
		day: '2-digit',
		month: 'long',
		year: 'numeric'
	})

export const ReviewsPage = () => {
	const {
		data: reviews = [],
		isLoading,
		isError
	} = useQuery({
		queryKey: reviewQueryKeys.admin,
		queryFn: ReviewsService.getAllForAdmin
	})
	const { createReview, updateReview } = useReviewMutation()
	const [selectedReviewId, setSelectedReviewId] = useState<number | null>(null)
	const [isEditing, setIsEditing] = useState(false)
	const [isCreating, setIsCreating] = useState(false)
	const selectedReview =
		reviews.find(review => review.id === selectedReviewId) ?? null
	const isSaving = updateReview.isPending

	const closeEditModal = () => {
		setSelectedReviewId(null)
		setIsEditing(false)
	}

	const closeCreateModal = () => setIsCreating(false)

	const saveReview = (values: ReviewSubmitValues) => {
		if (!selectedReview) return

		updateReview.mutate(
			{ reviewId: selectedReview.id, data: values },
			{ onSuccess: closeEditModal }
		)
	}

	const addReview = (values: ReviewSubmitValues) => {
		createReview.mutate(values, { onSuccess: closeCreateModal })
	}

	const setReviewVisibility = (review: Review) => {
		updateReview.mutate({
			reviewId: review.id,
			data: { isVisible: !(review.isVisible ?? true) }
		})
	}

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
			title: 'Мастер',
			key: 'staff',
			sorter: (a, b) =>
				(a.staff?.name ?? 'Не указан').localeCompare(
					b.staff?.name ?? 'Не указан',
					'ru'
				),
			render: (_, review) => review.staff?.name ?? 'Не указан'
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
			width: 320,
			sorter: (a, b) => a.text.localeCompare(b.text, 'ru'),
			render: (text: string) => (
				<div
					title={text}
					className='line-clamp-3 w-[280px] max-w-[280px] whitespace-normal break-words leading-5'
				>
					{text}
				</div>
			)
		},
		{
			title: 'Видимость',
			key: 'visibility',
			render: (_, review) =>
				(review.isVisible ?? true) ? (
					<Tag
						bordered={false}
						icon={<EyeOutlined />}
						className='!m-0 !inline-flex !items-center !gap-1.5 !rounded-full !border !border-emerald-400/40 !bg-emerald-950/60 !px-3 !py-1 !text-emerald-300'
					>
						На сайте
					</Tag>
				) : (
					<Tag
						bordered={false}
						icon={<EyeInvisibleOutlined />}
						className='!m-0 !inline-flex !items-center !gap-1.5 !rounded-full !border !border-copy/30 !bg-dark !px-3 !py-1 !text-copy'
					>
						Скрыт
					</Tag>
				)
		},
		{
			title: 'Действия',
			key: 'actions',
			fixed: 'right',
			render: (_, review) => (
				<div className='flex flex-col items-start'>
					<Button
						type='link'
						disabled={isSaving}
						onClick={() => {
							setSelectedReviewId(review.id)
							setIsEditing(false)
						}}
						className='!h-7 !px-0 !font-semibold !text-[#ffe476] hover:!text-[#fff0a8]'
					>
						Изменить
					</Button>
					<Button
						type='link'
						disabled={isSaving}
						onClick={() => setReviewVisibility(review)}
						className='!h-7 !px-0 !font-semibold !text-copy hover:!text-accent'
					>
						{(review.isVisible ?? true) ? 'Скрыть' : 'Показать'}
					</Button>
				</div>
			)
		}
	]

	return (
		<>
			<AdminTableLayout
				title='Отзывы'
				action={
					<AppButton
						appVariant='outline'
						onClick={() => setIsCreating(true)}
						disabled={createReview.isPending}
					>
						Добавить
					</AppButton>
				}
			>
				{isError ? (
					<p className='py-8 text-center text-red-400'>
						Не удалось загрузить список отзывов.
					</p>
				) : (
					<DataTable<Review>
						dataSource={reviews}
						columns={columns}
						rowKey='id'
						loading={isLoading}
						alwaysVisibleKeys={['actions']}
					/>
				)}
			</AdminTableLayout>

			<SettingsModal
				open={selectedReview !== null}
				onCancel={closeEditModal}
				onEdit={() => setIsEditing(true)}
				onCancelEdit={() => setIsEditing(false)}
				isEditing={isEditing}
				isSaving={isSaving}
				editFormId={REVIEW_FORM_ID}
			>
				{selectedReview && (
					<ReviewSettings
						key={selectedReview.id}
						review={selectedReview}
						formId={REVIEW_FORM_ID}
						isCreating={false}
						isEditing={isEditing}
						isSaving={isSaving}
						onSubmit={saveReview}
					/>
				)}
			</SettingsModal>

			<SettingsModal
				open={isCreating}
				onCancel={closeCreateModal}
				isCreating
				isSaving={createReview.isPending}
				editFormId={REVIEW_FORM_ID}
			>
				{isCreating && (
					<ReviewSettings
						review={null}
						formId={REVIEW_FORM_ID}
						isCreating
						isEditing
						isSaving={createReview.isPending}
						onSubmit={addReview}
					/>
				)}
			</SettingsModal>
		</>
	)
}
