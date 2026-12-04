import { useState } from 'react'

import { AppButton } from '@/components/ui/appButton/AppButton'

import GiftCertificateValueCard from './GiftCertificateValueCard'
import type { Offer } from '@/types/offers.interface'



const GiftCertificateSlide = ({offer}: {offer: Offer}) => {
	const [selectedCertificate, setSelectedCertificate] = useState<string | null>(
		null
	)
	return (
		<div className='mt-17 max-md:mt-4'>
			<div className='flex justify-center gap-20 max-md:flex-wrap max-md:gap-3'>
				{offer.offerItems.map(item => (
					<GiftCertificateValueCard
						key={item.id}
						value={item.value}
						onSelect={setSelectedCertificate}
						selected={selectedCertificate === item.value}
					/>
				))}
			</div>
			<div className='relative -top-3'>
				<div className='mx-auto max-w-150 text-center max-md:max-w-none'>
					{offer.description?.map((text, index) => (
						<p
							key={`${index}-${text}`}
							className={index === 0 ? 'mt-20 text-xl max-md:mt-6 max-md:text-base' : 'mt-4 text-xl max-md:text-base'}
						>
							{text}
						</p>
					))}
				</div>

				<div className='mx-auto mt-15 w-max max-md:mt-6 max-md:w-full'>
					<AppButton
						appVariant='primary'
						aria-label='Купить подарочный сертификат'
						className='h-14 w-108 text-[32px] hover:border-accent! hover:text-accent! max-md:w-full max-md:text-xl!'
					>
						Приобрести
					</AppButton>
				</div>

				<div className='mx-auto mt-10 flex max-w-100 flex-col gap-2 max-md:mt-5'>
					<AppButton
						appVariant='link'
						className='text-xl '
						aria-label='Войти в аккаунт'
					>
						Войти в аккаунт
					</AppButton>
					<AppButton
						appVariant='link'
						className='text-xl hover:text-accent! hover:underline!'
						aria-label='Зарегистрироваться'
					>
						Зарегистрироваться
					</AppButton>
				</div>
			</div>
		</div>
	)
}

export default GiftCertificateSlide
