import { Loader } from '@/components/ui/Loader'

import posingImage from '@/assets/images/posing.jpg'

import { ReviewSlider } from './ReviewSlider'
import { useReviews } from './useReview'

const ReviewsSection = () => {
	const { reviews, isLoading } = useReviews()

	return (
		<section className='mt-20 flex flex-row items-center max-md:mt-10 max-md:flex-col max-md:items-stretch'>
			<h2 className='flex w-1/8 rotate-180 items-end justify-center text-center text-[96px] font-bold text-head [writing-mode:vertical-rl] max-md:mb-5 max-md:w-full max-md:rotate-0 max-md:justify-start max-md:px-4 max-md:text-left max-md:text-4xl max-md:[writing-mode:horizontal-tb]'>
				Отзывы
			</h2>
			{isLoading ? <Loader /> : <ReviewSlider reviews={reviews} />}

			<img
				src={posingImage}
				className='w-3/8 shrink-0 object-contain max-md:hidden'
				alt=''
			/>
		</section>
	)
}
export default ReviewsSection
