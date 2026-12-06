import { useEffect, useMemo, useState } from 'react'

import { Loader } from '@/components/ui/Loader'
import { AppButton } from '@/components/ui/appButton/AppButton'

import { AppointmentRow } from './AppointmentRow'
import { useBooking } from '@/features/booking/context/useBooking'
import { useGetMyAppointments } from '@/features/booking/hooks/useAppointmentsService'

export const UserAppointments = () => {
	const { appointments, isLoading, isError } = useGetMyAppointments()
	const { openBooking } = useBooking()
	const [currentTime, setCurrentTime] = useState<number | null>(null)
	const sortedAppointments = useMemo(() => {
		const now = currentTime ?? 0

		return [...(appointments ?? [])].sort((left, right) => {
			const leftCancelled = left.status === 'CANCELLED'
			const rightCancelled = right.status === 'CANCELLED'
			if (leftCancelled !== rightCancelled) {
				return leftCancelled ? 1 : -1
			}

			const leftStart = new Date(left.startAt).getTime()
			const rightStart = new Date(right.startAt).getTime()
			const leftUpcoming = leftStart >= now
			const rightUpcoming = rightStart >= now

			if (leftUpcoming !== rightUpcoming) {
				return leftUpcoming ? -1 : 1
			}

			return leftUpcoming ? leftStart - rightStart : rightStart - leftStart
		})
	}, [appointments, currentTime])

	useEffect(() => {
		const updateCurrentTime = () => setCurrentTime(Date.now())
		const initialUpdate = window.setTimeout(updateCurrentTime, 0)
		const intervalId = window.setInterval(updateCurrentTime, 60_000)

		return () => {
			window.clearTimeout(initialUpdate)
			window.clearInterval(intervalId)
		}
	}, [])

	return (
		<div className='max-h-105 overflow-y-scroll scrollbar-thumb-gray-400'>
			<h2 className='border-b border-base text-2xl uppercase'>Ваши записи</h2>
			<div className='mr-2'>
				{isLoading ? (
					<Loader />
				) : isError ? (
					<p className='text-xl'>Не удалось загрузить записи</p>
				) : sortedAppointments.length < 1 ? (
					<div>
						<p className='text-xl '>У вас нет записей</p>
						<AppButton
							className='text-[20px]! text-copy!'
							onClick={() => openBooking()}
						>
							Записаться
						</AppButton>
					</div>
				) : (
					sortedAppointments.map(appointment => (
						<AppointmentRow
							key={appointment.id}
							appointment={appointment}
							currentTime={currentTime}
						></AppointmentRow>
					))
				)}
			</div>
		</div>
	)
}
