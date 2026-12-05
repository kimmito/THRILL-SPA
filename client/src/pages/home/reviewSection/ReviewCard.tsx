import { RxAvatar } from 'react-icons/rx'

import type { Review } from '@/types/review.type'

type ReviewCardProps = {
	review: Review
}

export const ReviewCard = ({ review }: ReviewCardProps) => {
	const formattedDate = new Date(review.date).toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	})
	return (
		<div className='keen-slider__slide min-w-0'>
			<div className='box-border h-full w-full max-w-full px-15 py-15 pr-25 max-md:px-4 max-md:py-5 max-md:pr-4'>
				<div className='flex min-w-0 flex-row items-center gap-5 max-md:gap-3'>
					<div className='mt-3 shrink-0'>
						{review.imagePath ? (
							<img
								src={review.imagePath}
								alt={review.author}
								className='h-16 w-16 rounded-full max-md:h-12 max-md:w-12'
							/>
						) : (
							<RxAvatar className='h-16 w-16 max-md:h-12 max-md:w-12' />
						)}
					</div>

					<div className='min-w-0'>
						<p className='truncate text-[32px] font-bold text-head max-md:text-xl'>
							{review.author}
						</p>
						<p className='text-[24px] leading-none text-head max-md:text-sm'>
							{formattedDate}
						</p>
					</div>
				</div>
				<div className='mb-5 max-md:mb-3'>
					{[...Array(review.stars)].map((_, i) => (
						<span key={i} className='text-[32px] text-yellow-500 max-md:text-2xl'>
							★
						</span>
					))}
					{[...Array(5 - review.stars)].map((_, i) => (
						<span key={i} className='text-[32px] text-gray-300 max-md:text-2xl'>
							★
						</span>
					))}
				</div>
				<p className='max-w-full overflow-hidden break-words text-2xl font-bold leading-snug text-head max-md:text-base'>
					{review.text}
				</p>
			</div>
		</div>
	)
}
