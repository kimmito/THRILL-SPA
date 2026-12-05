import { useState } from 'react'

import { Loader } from '@/components/ui/Loader'

import thrillFrame from '@/assets/svg/thrill.svg'

import OffersCarousel from './OffersCarousel'
import './OffersSection.css'
import { useOffers } from './useOffers'

const OffersSection = () => {
	const { offers, isLoading } = useOffers()
	const [activeIndex, setActiveIndex] = useState(0)
	const activeOffer = offers[activeIndex] ?? offers[0]

	return (
		<section className='relative mt-50 mb-22 overflow-visible px-4 max-md:my-16' id='offers'>
			<div className='relative mx-auto min-h-180 max-w-420 px-[15%] py-[8%] lg:min-h-230 max-md:min-h-0 max-md:rounded-xl max-md:border max-md:border-line/60 max-md:bg-dark/30 max-md:px-4 max-md:pb-16 max-md:pt-5'>
				<h2 className='absolute -top-20 left-23 z-1 inline-block max-w-140 text-8xl font-bold text-head max-md:relative max-md:inset-auto max-md:mb-5 max-md:max-w-none max-md:text-center max-md:text-3xl'>
					<p
						key={activeOffer?.id}
						className='offers-title-animated inline-block'
					>
						{activeOffer?.title}
					</p>
				</h2>
				<img
					src={thrillFrame}
					alt=''
					aria-hidden='true'
					className='pointer-events-none absolute inset-0 h-full w-full select-none object-fill opacity-100 mix-blend-multiply max-md:hidden'
				/>

				<div className='relative z-10 mx-20 sm:min-h-130 lg:min-h-145 max-md:mx-0 max-md:min-h-0'>
					{isLoading ? (
						<div className='flex w-full items-center justify-center sm:min-h-130 lg:min-h-145 max-md:min-h-48'>
							<Loader />
						</div>
					) : (
						<OffersCarousel
							offers={offers}
							activeIndex={activeIndex}
							onOfferSelect={setActiveIndex}
						/>
					)}
				</div>
			</div>
		</section>
	)
}

export default OffersSection
