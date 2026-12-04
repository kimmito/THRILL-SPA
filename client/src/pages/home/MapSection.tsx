import { useState } from 'react'
import { FaCalendarCheck, FaPhoneAlt } from 'react-icons/fa'
import { IoMdMailOpen } from 'react-icons/io'

import mapPreview from '@/assets/images/map-preview.png'

const MapSection = () => {
	const [isMapLoaded, setIsMapLoaded] = useState(false)

	return (
		<section
			className='flex flex-col max-w-370 mx-auto shadow-lg shadow-black/20 lg:flex-row mt-20 mb-30'
			id='map'
		>
			<div className='relative flex w-full flex-col pt-16 justify-start gap-1 bg-panel p-10 pl-8 text-copy lg:w-1/2 lg:pl-20'>
				<h3 className='mb-2 text-4xl font-bold max-md:text-2xl'>Краеведа Соловьёва</h3>
				<p className='mb-4 text-md text-copy/60 max-md:text-sm'>
					Краснодар, ул. Краеведа Соловьёва 6, к. 3
				</p>
				<p className='text-2xl font-bold hover:text-accent max-md:text-lg'>
					<FaPhoneAlt className='mr-2 inline' size={14} />
					<a href='tel:+79615177332'>+7 (961) 517-73-32</a>
				</p>
				<p className='text-[19px] hover:text-accent max-md:text-sm'>
					<IoMdMailOpen className='group mr-1.5 inline' size={17} />
					<a
						href='mailto:thrill@gmail.com'
						className='text-copy/80 '
					>
						thrill@gmail.com
					</a>
				</p>
				<p className='text-[16px] max-md:text-sm'>
					<FaCalendarCheck
						className='relative bottom-0.5 mr-1.5 inline'
						size={17}
					/>
					Пн-Вс: 10:00-22:00
				</p>
			</div>
			<div className='relative h-100! w-full overflow-hidden bg-panel lg:h-auto lg:w-2/3'>
				<div className='absolute inset-0'>
					<img
						src={mapPreview}
						alt=''
						aria-hidden='true'
						className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
							isMapLoaded ? 'opacity-0' : 'opacity-100'
						}`}
					/>
					<iframe
						title='Карта салона THRILL'
						src='https://yandex.ru/map-widget/v1/?um=constructor%3A5954de921996fd1651ff9984439f336ea9a5b19c669b94d1a66cf1fe9f11064d&amp;source=constructor'
						className={`relative h-full w-full border-0 transition-opacity duration-500 ${
							isMapLoaded ? 'opacity-100' : 'opacity-0'
						}`}
						loading='lazy'
						onLoad={() => setIsMapLoaded(true)}
					></iframe>
				</div>
			</div>
		</section>
	)
}

export default MapSection
