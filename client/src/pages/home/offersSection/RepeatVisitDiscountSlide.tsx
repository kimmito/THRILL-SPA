import { useNavigate } from 'react-router'

import { AppButton } from '@/components/ui/appButton/AppButton'

import { useAuth } from '@/hooks/useAuth'

import type { Offer } from '@/types/offers.interface'

import ticketImage from '@/assets/images/ticket.png'

import { useLogoutMutation } from '@/features/user/hooks/useLogoutMutation'

const RepeatVisitDiscountSlide = ({ offer }: { offer: Offer }) => {
	const { user } = useAuth()
	const { logout, isLoadingLogout } = useLogoutMutation()
	const navigate = useNavigate()
	return (
		<div className='mx-5 flex h-full flex-col items-center justify-center max-md:mx-0'>
			<ul className='relative flex w-full max-w-325 justify-between [&>li:nth-child(odd)]:translate-y-1/5 max-md:flex-wrap max-md:justify-center max-md:gap-x-2 max-md:gap-y-4 max-md:[&>li:nth-child(odd)]:translate-y-0'>
				{offer.offerItems.map(item => (
					<li key={item.id}>
						<div className='relative flex px-10 max-md:px-6'>
							<p
								style={{ writingMode: 'vertical-lr' }}
								className='absolute bottom-5 left-6 rotate-180 pt-10 text-[32px] text-nowrap text-head max-md:bottom-3 max-md:left-3 max-md:pt-4 max-md:text-[18px]'
							>
								{item.title}
							</p>
							<div
								className={`${item.value.length > 8 ? 'text-2xl pt-12' : item.value.length > 6 ? 'text-[30px] pt-14' : 'text-[34px]'} h-100 w-57.5 bg-center bg-contain bg-no-repeat pt-9 text-center font-bold max-md:h-56 max-md:w-32 max-md:pt-5 max-md:text-xl`}
								style={{ backgroundImage: `url(${ticketImage})` }}
							>
								{item.value}
							</div>
						</div>
					</li>
				))}
			</ul>
			<div>
				<div className='mx-auto mt-2 w-max max-md:mt-6 max-md:w-full'>
					<AppButton
						appVariant='primary'
						aria-label='Получить скидку'
						className='h-14 w-90 text-[28px]! hover:border-accent! hover:text-accent! max-md:w-full max-md:text-xl!'
					>
						Получить скидку
					</AppButton>
				</div>

				<div className='mx-auto mt-10 flex max-w-100 flex-col gap-2 max-md:mt-5'>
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

export default RepeatVisitDiscountSlide
