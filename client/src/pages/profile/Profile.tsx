import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

import { Loader } from '@/components/ui/Loader'

import { useProfile } from '@/hooks/useProfile'

import { ProfileHeader } from '../../features/profile/components/ProfileHeader'
import { UserAppointments } from '../../features/profile/components/UserAppointments'

import { useLogoutMutation } from '@/features/user/hooks/useLogoutMutation'

const Profile = () => {
	const { user, isLoading, isError, error } = useProfile()
	const [isEditing, setIsEditing] = useState<boolean>(false)
	const { logout, isLoadingLogout } = useLogoutMutation()

	useEffect(() => {
		if (isError) {
			toast.error(
				error instanceof Error ? error.message : 'Не удалось загрузить профиль'
			)
		}
	}, [error, isError])

	if (isLoading) {
		return <Loader />
	}

	if (isError || !user) {
		return null
	}

	return (
		<div className='flex h-105 min-h-screen flex-row items-center justify-center gap-3 max-md:h-auto max-md:flex-col max-md:items-stretch max-md:gap-4 max-md:px-4 max-md:py-6'>
			<div className='min-h-100 w-full max-w-xl border border-button/30 bg-base/80 p-10 shadow-md max-md:min-h-0 max-md:p-5'>
				<ProfileHeader
					user={user}
					isEditing={isEditing}
					isLoading={isLoading}
					isLoadingLogout={isLoadingLogout}
					logout={logout}
					setIsEditing={setIsEditing}
				/>
			</div>
			<div className='min-h-100 w-full max-w-xl border border-button/30 bg-base/80 p-10 shadow-md max-md:min-h-0 max-md:p-5'>
				<UserAppointments />
			</div>
		</div>
	)
}

export default Profile
