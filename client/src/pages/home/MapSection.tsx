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
				<h3 className='mb-2 text-4xl font-bold max-md:text-2xl'>
					Краеведа Соловьёва
				</h3>
				<p className='mb-4 text-md text-copy/60 max-md:text-sm'>
					Краснодар, ул. Краеведа Соловьёва 6, к. 3
				</p>
				<p className='text-2xl font-bold hover:text-accent max-md:text-lg'>
					<FaPhoneAlt className='mr-2 inline' size={14} />
					<a href='tel:+79615177332'>+7 (961) 517-73-32</a>
				</p>
				<p className='text-[19px] hover:text-accent max-md:text-sm'>
					<IoMdMailOpen className='group mr-1.5 inline' size={17} />
					<a href='mailto:thrill@gmail.com' className='text-copy/80 '>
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
						id='map_526176370'
						title='Карта салона THRILL'
						width='100%'
						className={`relative h-full w-full border-0 transition-opacity duration-500 ${
							isMapLoaded ? 'opacity-100' : 'opacity-0'
						}`}
						loading='lazy'
						onLoad={() => setIsMapLoaded(true)}
						height='600px'
						src='https://makemap.2gis.ru/widget?data=eJyFkElPg0AUx7_LeCxpHmXrkPRQB-2GpEPd0HjAMuIYypBhWrqk392Bajz6jv8tL78TEjJjkmUTJjZMSc5q5L-ekDpUDPnolqVqKxkyUCVFxaTq_BNai0JI7V-5AIBt7SuuirbxePO5Wj3s72bTJofFlNYR8SD06G4V0K2ajCEM4jwjPUjCmDejka5mrF5LXikuSj2wnI57_xYPAa15QDd_Om6zKiINJAFVtHpY3c7n9zdN_kECWrZ6aNFtRFxIvDgn18NZRD4gfG47NoQy_tJb-umF1uN2Y6fIAcK864uImJBM6S7T2eQ95sdmtw7s9vnjrMzYHvkm_N7ZQPkF5qFF9UNyKXipdH4tNHBepqoDbeE-2C54jmE7fcAwdPGb7vMM-Q4enN8MtEmrpaj5Bc4JFalCfpc1TbBsGLgDF1sGKlr7smZ7A0ubJsbg6P-E2OjvPL2qKYuiePpkrHjpVCW37PwNO2WeOA'
						sandbox='allow-modals allow-forms allow-scripts allow-same-origin allow-popups allow-top-navigation-by-user-activation'
					></iframe>
				</div>
			</div>
		</section>
	)
}

export default MapSection
