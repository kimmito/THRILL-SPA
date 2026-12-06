import type { Review } from '@/types/review.type'

import { getReviewsUrl } from '@/config/api.config'

import { request } from '@/api/request.api'

import type {
	ReviewCreateSubmitValues,
	ReviewUpdateSubmitValues
} from '@/features/admin/components/sections/reviews/review.schemas'

export const reviewQueryKeys = {
	all: ['reviews'] as const,
	admin: ['admin', 'reviews'] as const
}

export const ReviewsService = {
	async getAll() {
		return request<Review[]>({
			url: getReviewsUrl(''),
			method: 'GET'
		})
	},

	async getAllForAdmin() {
		return request<Review[]>({
			url: getReviewsUrl('/admin'),
			method: 'GET'
		})
	},

	async createReview(data: ReviewCreateSubmitValues) {
		return request<Review>({
			url: getReviewsUrl('/admin/create'),
			method: 'POST',
			data
		})
	},

	async updateReview({
		reviewId,
		data
	}: {
		reviewId: number
		data: ReviewUpdateSubmitValues
	}) {
		return request<Review>({
			url: getReviewsUrl(`/admin/update/${reviewId}`),
			method: 'PATCH',
			data
		})
	}
}
