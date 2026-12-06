import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import { ReviewsService, reviewQueryKeys } from '@/services/reviews.service'

import type {
	ReviewCreateSubmitValues,
	ReviewUpdateSubmitValues
} from './review.schemas'

export const useReviewMutation = () => {
	const queryClient = useQueryClient()
	const invalidateReviews = async () => {
		await Promise.all([
			queryClient.invalidateQueries({ queryKey: reviewQueryKeys.admin }),
			queryClient.invalidateQueries({ queryKey: reviewQueryKeys.all })
		])
	}

	const createReview = useMutation({
		mutationFn: (data: ReviewCreateSubmitValues) =>
			ReviewsService.createReview(data),
		mutationKey: ['admin', 'reviews', 'create'],
		async onSuccess() {
			toast.success('Отзыв успешно создан')
			await invalidateReviews()
		},
		onError() {
			toast.error('Не удалось создать отзыв')
		}
	})
	const updateReview = useMutation({
		mutationFn: ({
			reviewId,
			data
		}: {
			reviewId: number
			data: ReviewUpdateSubmitValues
		}) => ReviewsService.updateReview({ reviewId, data }),
		mutationKey: ['admin', 'reviews', 'update'],
		async onSuccess() {
			toast.success('Изменения отзыва сохранены')
			await invalidateReviews()
		},
		onError() {
			toast.error('Не удалось сохранить отзыв')
		}
	})

	return { createReview, updateReview }
}
