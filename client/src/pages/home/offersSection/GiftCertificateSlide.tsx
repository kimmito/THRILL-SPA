import { useState } from 'react'
import { useNavigate } from 'react-router'

import { AppButton } from '@/components/ui/appButton/AppButton'

import { useAuth } from '@/hooks/useAuth'

import type { Offer } from '@/types/offers.interface'

import GiftCertificateValueCard from './GiftCertificateValueCard'
import { useLogoutMutation } from '@/features/user/hooks/useLogoutMutation'

const GiftCertificateSlide = ({ offer }: { offer: Offer }) => {
	const [selectedCertificate, setSelectedCertificate] = useState<string | null>(
		null
	)
	const { user } = useAuth()
	const { logout, isLoadingLogout } = useLogoutMutation()
	const navigate = useNavigate()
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
							className={
								index === 0
									? 'mt-20 text-xl max-md:mt-6 max-md:text-base'
									: 'mt-4 text-xl max-md:text-base'
							}
						>
							{text}
						</p>
					))}
				</div>

				<div className='mx-auto mt-15 w-max max-md:mt-6 max-md:w-full flex flex-col gap-10'>
					<AppButton
						appVariant='primary'
						aria-label='Купить подарочный сертификат'
						className='h-14 w-108 text-[32px] hover:border-accent! hover:text-accent! max-md:w-full max-md:text-xl!'
					>
						Приобрести
					</AppButton>
					{!user ? (
					<div className='flex flex-col gap-2 max-md:text-sm'>
						<AppButton
							appVariant='link'
							className='px-2'
							onClick={() => navigate('/auth/login')}
						>
							<span>Войти в аккаунт</span>
						</AppButton>
						<AppButton
							appVariant='link'
							className='px-2'
							onClick={() => navigate('/auth/register')}
						>
							Зарегистрироваться
						</AppButton>
					</div>
				) : (
					<AppButton
						appVariant='link'
						className='px-2 -mt-5 opacity-60 hover:opacity-100'
						onClick={() => {
							logout()
						}}
					>
						{isLoadingLogout ? 'Выход...' : 'Выйти из аккаунта'}
					</AppButton>
				)}
				</div>

				
			</div>
		</div>
	)
}

export default GiftCertificateSlide
