import type { RefObject } from 'react'
import { useNavigate } from 'react-router'

import { AppButton } from '@/components/ui/appButton/AppButton'

import { useAuth } from '@/hooks/useAuth'

import heroImage from '@/assets/images/hero.jpg'

import { useCategory } from './servicesSection/hooks/useCategory'
import { useBooking } from '@/features/booking/context/useBooking'
import { useLogoutMutation } from '@/features/user/hooks/useLogoutMutation'

export type HeroSectionProps = {
	servicesRef?: RefObject<HTMLDivElement | null> | null
}

export const HeroSection = () => {
	const links = [
		{ href: '#about', label: 'О нас' },
		{ href: '#services', label: 'Услуги' },
		{ href: '#portfolio', label: 'Портфолио' },
		{ href: '#map', label: 'Контакты' }
	]

	const { user } = useAuth()
	const navigate = useNavigate()
	const { categories } = useCategory()
	const { openBooking } = useBooking()
	const handleShopClick = () => {
		navigate('/shop')
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}
	const { logout, isLoadingLogout } = useLogoutMutation()
	return (
		<section
			className='relative mx-auto mt-10 flex h-[92vh] max-w-375 items-center justify-between gap-20 px-4 max-md:mt-16 max-md:h-auto max-md:min-h-[calc(100svh-4rem)] max-md:gap-0 max-md:py-8'
			id='home'
		>
			<div className='mx-20 flex w-1/2 flex-col items-center justify-center text-center max-md:mx-0 max-md:w-full'>
				<nav className='mb-8 w-full max-md:mb-6'>
					<ul className='mb-10 flex w-full justify-between max-md:mb-8 max-md:grid max-md:grid-cols-2 max-md:gap-2'>
						{links.map(link => (
							<li key={link.label}>
								<AppButton
									appVariant='outline'
									className='px-7! py-5! text-[16px]! max-md:w-full max-md:px-2! max-md:py-2! max-md:text-[14px]!'
									href={link.href}
								>
									{link.label}
								</AppButton>
							</li>
						))}
					</ul>
				</nav>
				<div className='flex flex-col items-center justify-center'>
					<h2 className='block text-3xl uppercase max-md:text-xl'>
						Салон красоты в Краснодаре
					</h2>
					<h1 className='block text-8xl font-title font-semibold uppercase tracking-widest max-md:text-6xl max-md:tracking-normal'>
						Thrill
					</h1>
					<ul className='-mt-1 flex justify-center text-[23px] [&>li]:after:mx-4 [&>li]:after:content-["|"] [&>li]:last:after:mx-0 [&>li]:last:after:content-[""] max-md:flex-wrap max-md:gap-x-2 max-md:text-[16px] max-md:[&>li]:after:mx-2'>
						{categories.map(category => (
							<li key={category.name}>
								<span className='lowercase'>{category.name}</span>
							</li>
						))}
					</ul>
				</div>

				<div className='mb-18 mt-12 flex w-full justify-between max-md:mb-8 max-md:mt-8 max-md:justify-center max-md:gap-3'>
					<AppButton
						appVariant='primary'
						className='w-75 py-6 text-2xl! max-md:w-auto max-md:flex-1 max-md:px-2! max-md:py-4! max-md:text-lg!'
						onClick={() => openBooking()}
					>
						Онлайн-запись
					</AppButton>
					<AppButton
						appVariant='primary'
						className='w-75 py-6 text-2xl! max-md:w-auto max-md:flex-1 max-md:px-2! max-md:py-4! max-md:text-lg!'
						onClick={handleShopClick}
					>
						Магазин
					</AppButton>
				</div>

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
			<div className='max-md:hidden'>
				<img
					src={heroImage}
					alt='Салон красоты THRILL'
					className='-z-1 h-[99vh] object-cover relative right-0 -top-14 shadow-lg shadow-fuchsia-950/20 rounded-b-lg overflow-hidden w-full mix-blend-lighten opacity-60'
				/>
			</div>
		</section>
	)
}
