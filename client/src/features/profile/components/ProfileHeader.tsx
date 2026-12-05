import { RxAvatar } from 'react-icons/rx'
import { useNavigate } from 'react-router'

import { AppButton } from '@/components/ui/appButton/AppButton'

import type { IUser } from '@/types/user.types'

import { EditBadge } from './EditBadge'
import { SettingsForm } from '@/features/user/SettingsForm'

type ProfileHeaderProps = {
	user: IUser
	isEditing: boolean
	isLoading: boolean
	isLoadingLogout: boolean
	setIsEditing: (isEditing: boolean) => void
	logout: () => void
}

export const ProfileHeader = ({
	user,
	isEditing,
	isLoading,
	isLoadingLogout,
	setIsEditing,
	logout
}: ProfileHeaderProps) => {
	const navigate = useNavigate()
	return (
		<div className='h-105 max-md:h-auto'>
			<div className='mb-8 flex w-full flex-wrap items-center gap-4 hover:cursor-pointer max-md:gap-x-3 max-md:gap-y-4'>
				{user?.picture ? (
					<div className='relative group'>
						<img
							src={user.picture}
							alt='Avatar'
							className='w-16 h-16 shrink-0 rounded-full object-cover'
						/>
						<EditBadge />
					</div>
				) : (
					<div className='relative w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-button/20 text-button text-2xl group'>
						{user?.displayName?.[0]?.toUpperCase() ?? <RxAvatar />}
						<EditBadge />
					</div>
				)}

				<p className='m-0 flex-1 cursor-auto text-2xl font-bold leading-none max-md:text-lg'>
					{isEditing ? 'Редактирование профиля' : 'Профиль'}
				</p>
				<div className='ml-auto flex items-center gap-3 max-md:ml-0 max-md:w-full max-md:gap-2'>
					<button
						type='button'
						className='cursor-pointer text-sm! text-copy/80 hover:text-copy max-md:flex-1 max-md:border max-md:border-line max-md:px-3 max-md:py-3 max-md:text-center max-md:text-sm'
						onClick={() => {
							logout()
						}}
					>
						{isLoadingLogout ? 'Выход...' : 'Выйти из профиля'}
					</button>

					<AppButton
						appVariant='outline'
						className='shrink-0 text-sm! max-md:flex-1 max-md:px-3! max-md:py-3! max-md:text-sm!'
						onClick={() => setIsEditing(!isEditing)}
					>
						{isEditing ? 'Отмена' : 'Редактировать'}
					</AppButton>
				</div>
			</div>

			<SettingsForm
				user={user}
				isLoading={isLoading}
				isEditing={isEditing}
				onCancel={() => setIsEditing(false)}
			/>
			{user?.role === 'ADMIN' && (
				<AppButton
					appVariant='outline'
					className='text-[18px]! w-full p-4.5! mt-2'
					onClick={() => {
						navigate('/admin')
						window.scrollTo(0, 0)
					}}
				>
					Админ-Панель
				</AppButton>
			)}
		</div>
	)
}
