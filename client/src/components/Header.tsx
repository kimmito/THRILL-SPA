import { useEffect, useState } from 'react'
import { AiFillInstagram } from 'react-icons/ai'
import { FaPhoneAlt, FaTelegramPlane, FaVk } from 'react-icons/fa'
import { RxAvatar } from 'react-icons/rx'
import { useLocation, useNavigate } from 'react-router'

import { useProfile } from '@/hooks/useProfile'

import { Navigation } from './Navigation'
import { AppButton } from './ui/appButton/AppButton'
import { useBooking } from '@/features/booking/context/useBooking'

const socialLinks = [
	{
		href: 'https://instagram.com',
		icon: <AiFillInstagram size={20} />,
		label: 'Instagram'
	},
	{
		href: 'https://vk.com',
		icon: <FaVk size={20} />,
		label: 'VK'
	},
	{
		href: 'https://telegram.com',
		icon: <FaTelegramPlane size={20} />,
		label: 'Telegram'
	}
]

const Header = () => {
	const [isHeroVisible, setIsHeroVisible] = useState(true)
	const { openBooking } = useBooking()
	const { pathname } = useLocation()
	const { user } = useProfile()
	const isAdminPage = pathname.startsWith('/admin')
	const isShopPage = pathname.startsWith('/shop')
	useEffect(() => {
		if (isShopPage || isAdminPage) return
		const hero = document.getElementById('home')
		if (!hero) return

		const observer = new IntersectionObserver(
			([entry]) => {
				setIsHeroVisible(!entry.isIntersecting)
			},
			{
				threshold: 0.1
			}
		)

		observer.observe(hero)
		return () => observer.disconnect()
	}, [isAdminPage, isShopPage])
	const navigate = useNavigate()
	const handleLogoClick = () => {
		navigate('/')
		window.location.reload()
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	if (isAdminPage) {
		return (
			<header className='fixed top-0 left-0 z-1000 h-18 w-full border-b border-line bg-base/95 shadow-lg backdrop-blur'>
				<div className='mx-auto flex h-full w-full max-w-[1800px] items-center justify-between px-4 sm:px-6 lg:px-8'>
					<div className='flex min-w-0 items-center gap-3 sm:gap-5'>
						<button
							type='button'
							onClick={handleLogoClick}
							className='font-title text-2xl uppercase text-copy transition-colors hover:text-accent sm:text-3xl'
							aria-label='На главную'
						>
							Thrill
						</button>
						<div className='h-8 w-px bg-line' />
						<div className='min-w-0 flex items-center'>
							<p className='truncate text-xl uppercase tracking-[0.2em] text-copy/60'>
								Рабочее пространство
							</p>
							<p className='truncate text-sm font-semibold text-head sm:text-base'>
								Администрирование
							</p>
						</div>
					</div>
					<div className='flex shrink-0 items-center gap-2 sm:gap-4'>
						<AppButton
							appVariant='outline'
							onClick={() => navigate('/')}
							className='border border-line px-8! py-5! text-[22px]! text-copy transition-colors hover:bg-base! hover:text-accent! sm:px-4'
						>
							<span className='hidden sm:inline'>На сайт</span>
							<span className='sm:hidden' aria-hidden='true'>
								↗
							</span>
						</AppButton>
						<button
							type='button'
							onClick={() => navigate('/profile')}
							aria-label='Открыть профиль'
							className='flex h-10 w-10 items-center justify-center overflow-hidden border border-line bg-panel text-xl text-copy transition-colors hover:border-accent'
						>
							{user?.picture ? (
								<img
									src={user.picture}
									alt=''
									className='h-full w-full object-cover'
								/>
							) : (
								(user?.displayName?.[0]?.toUpperCase() ?? <RxAvatar />)
							)}
						</button>
					</div>
				</div>
			</header>
		)
	}

	return (
		<header
			className={`w-full h-18 fixed top-0 left-0 z-1000 transition-color duration-200 ${isShopPage || isHeroVisible ? 'bg-base/90' : 'bg-transparent'}`}
		>
			<div className='container mx-auto h-full flex items-center justify-between px-6.5'>
				<div
					className={`${isShopPage || isHeroVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500 flex items-center`}
				>
					<AppButton
						appVariant='link'
						className='flex flex-col items-center mb-3 group/logo no-underline!'
						onClick={() => {
							handleLogoClick()
						}}
					>
						<div>
							<p className='group-hover/logo:text-copy/70 transition-colors duration-300 font-title text-[36px] uppercase text-copy'>
								Thrill
							</p>
							<p className='group-hover/logo:text-copy/80 transition-colors duration-300 text-[13px] tracking-wider leading-0 text-head'>
								Салон красоты в Краснодаре
							</p>
						</div>
					</AppButton>
					<AppButton
						appVariant='primary'
						className='text-lg! hover:text-accent! mx-7 px-7 py-4.5 hover:bg-transparent! shadow-lg '
						onClick={() => openBooking()}
					>
						Онлайн-запись
					</AppButton>
					<Navigation />
					{user?.role === 'ADMIN' && (
						<AppButton
							appVariant='outline'
							className='text-[18px]! p-4.5! ml-6'
							onClick={() => {
								navigate('/admin')
								window.scrollTo(0, 0)
							}}
						>
							Админ-Панель
						</AppButton>
					)}
				</div>

				<div className='flex space-x-2 items-center'>
					{socialLinks.map(link => (
						<AppButton
							key={link.href}
							href={link.href}
							target='_blank'
							rel='noopener noreferrer'
							aria-label={link.label}
							icon={link.icon}
							appVariant='icon'
							className='size-10! min-w-10! [&_.ant-btn-icon]:flex [&_.ant-btn-icon]:items-center [&_.ant-btn-icon]:justify-center'
						/>
					))}
					<AppButton
						href='tel:+79615177332'
						icon={<FaPhoneAlt size={18} />}
						appVariant='icon'
						className='w-full h-10! px-8 bg-button! text-[22px] hover:bg-transparent! hover:text-accent! hover:border-accent!'
					>
						+7 (961) 517-73-32
					</AppButton>
					<AppButton
						appVariant='icon'
						className='w-10 h-10!'
						onClick={() => {
							navigate('/profile')
							window.scrollTo(0, 0)
						}}
					>
						{user?.picture ? (
							<img
								src={user.picture}
								alt='Avatar'
								className='w-10 h-10 shrink-0 object-cover'
							/>
						) : (
							<div className='w-10 h-10 shrink-0 flex items-center justify-center rounded-full text-button text-2xl'>
								{user?.displayName?.[0]?.toUpperCase() ?? <RxAvatar />}
							</div>
						)}
					</AppButton>
				</div>
			</div>
		</header>
	)
}

export default Header
