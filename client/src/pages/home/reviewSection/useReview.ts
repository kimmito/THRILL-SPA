import { useQuery } from '@tanstack/react-query'

import { ReviewsService, reviewQueryKeys } from '@/services/reviews.service'

export const useReviews = () => {
	const { data: reviews, isLoading } = useQuery({
		queryKey: reviewQueryKeys.all,
		queryFn: ReviewsService.getAll
	})
	return { reviews: reviews || [], isLoading }
}
