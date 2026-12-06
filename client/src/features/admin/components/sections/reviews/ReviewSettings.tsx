import type { Review } from '@/types/review.type'

import { ReviewForm } from './ReviewForm'
import type { ReviewSubmitValues } from './review.schemas'

interface ReviewSettingsProps {
	review: Review | null
	formId: string
	isCreating: boolean
	isEditing: boolean
	isSaving: boolean
	onSubmit: (values: ReviewSubmitValues) => void
}

export const ReviewSettings = ({
	review,
	formId,
	isCreating,
	isEditing,
	isSaving,
	onSubmit
}: ReviewSettingsProps) => (
	<div className='space-y-6'>
		<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
			<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
				Отзыв
			</p>
			<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
				{isCreating ? 'Новый отзыв' : review?.author}
			</h2>
		</div>

		<ReviewForm
			key={review?.id ?? 'new'}
			review={review}
			formId={formId}
			isEditing={isEditing}
			isSaving={isSaving}
			onSubmit={onSubmit}
		/>
	</div>
)
