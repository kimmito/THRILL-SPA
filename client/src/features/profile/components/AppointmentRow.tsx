import { Select } from 'antd'
import { type FormEvent, useState } from 'react'

import '@/features/admin/components/sections/schedule/ScheduleCreateForm.css'
import {
	useCancelMyAppointment,
	useRescheduleMyAppointment
} from '@/features/booking/hooks/useAppointmentsService'
import {
	useAvailableDates,
	useAvailableSlots
} from '@/features/booking/hooks/useAvailabilityService'
import {
	type Appointment,
	AppointmentStatus
} from '@/features/booking/types/booking.types'

interface AppointmentRowProps {
	appointment: Appointment
	currentTime: number | null
}

interface FormattedDateTime {
	date: string
	time: string
}

const statusLabels: Record<AppointmentStatus, string> = {
	PENDING: 'Ждёт подтверждения',
	CONFIRMED: 'Подтверждена',
	CANCELLED: 'Запись отменена',
	COMPLETED: 'Завершена',
	NOT_COME: 'Не пришёл'
}

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
	day: '2-digit',
	month: '2-digit',
	year: '2-digit'
})

const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
	hour: '2-digit',
	minute: '2-digit'
})

const dateOptionLabel = (value: string) => {
	const [year, month, day] = value.split('-').map(Number)
	return new Date(year, month - 1, day).toLocaleDateString('ru-RU', {
		weekday: 'long',
		day: '2-digit',
		month: 'long'
	})
}

const splitDateTime = (input: string): FormattedDateTime => {
	const date = new Date(input)

	if (isNaN(date.getTime())) {
		return { date: '-', time: '-' }
	}

	return {
		date: dateFormatter.format(date),
		time: timeFormatter.format(date)
	}
}

export const AppointmentRow = ({
	appointment,
	currentTime
}: AppointmentRowProps) => {
	const { cancelAppointment, isCancelling } = useCancelMyAppointment()
	const { rescheduleAppointment, isRescheduling } = useRescheduleMyAppointment()
	const [isReschedulingOpen, setIsReschedulingOpen] = useState(false)
	const [newDate, setNewDate] = useState('')
	const [newStartAt, setNewStartAt] = useState('')
	const {
		availableDates,
		isLoading: isLoadingDates,
		isError: isDatesError
	} = useAvailableDates(
		appointment.serviceId,
		appointment.staffId,
		appointment.durationMinutesSnapshot,
		undefined,
		isReschedulingOpen
	)
	const isActive =
		appointment.status === AppointmentStatus.PENDING ||
		appointment.status === AppointmentStatus.CONFIRMED
	const canChange =
		isActive &&
		currentTime !== null &&
		new Date(appointment.startAt).getTime() - currentTime >= 2 * 60 * 60 * 1000
	const {
		availableSlots,
		isLoading: isLoadingSlots,
		isError: isSlotsError
	} = useAvailableSlots(
		appointment.serviceId,
		newDate || null,
		appointment.staffId,
		appointment.durationMinutesSnapshot,
		undefined,
		isReschedulingOpen
	)
	const { date: startDate, time: startTime } = splitDateTime(
		appointment.startAt
	)
	const { time: endTime } = splitDateTime(appointment.endAt)

	const openRescheduleForm = () => {
		setNewDate('')
		setNewStartAt('')
		setIsReschedulingOpen(true)
	}

	const submitReschedule = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		if (!newStartAt) return

		rescheduleAppointment(
			{ appointmentId: appointment.id, startAt: newStartAt },
			{ onSuccess: () => setIsReschedulingOpen(false) }
		)
	}

	return (
		<div className='my-2 border border-button/80 p-3'>
			<div className='flex justify-between'>
				<div>
					<h3
						className={`${appointment.status === 'CANCELLED' ? 'text-red-500' : appointment.status === 'COMPLETED' ? 'text-green-600' : appointment.status === 'PENDING' ? 'text-yellow-500' : appointment.status === 'CONFIRMED' ? 'text-blue-600' : ''}`}
					>
						{statusLabels[appointment.status]}
					</h3>
					<h3 className='text-2xl '>{appointment.serviceNameSnapshot}</h3>
					<p>Мастер: {appointment.staffNameSnapshot}</p>
				</div>
				<div>
					<p className='text-end'>
						<p className='text-[20px]'>{startDate}</p>
						<p className='text-[14px]'>
							{startTime} - {endTime}
						</p>
					</p>
				</div>
			</div>

			{canChange && (
				<div className='mt-2 flex gap-2'>
					<button
						type='button'
						className='flex-1 cursor-pointer border border-button px-2 py-1 text-sm uppercase hover:bg-button/15'
						onClick={openRescheduleForm}
					>
						Перенести
					</button>
					<button
						disabled={isCancelling}
						type='button'
						className='flex-1 cursor-pointer bg-red-500/70 px-2 py-1 text-sm uppercase hover:bg-red-500 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50'
						onClick={() => cancelAppointment(appointment.id)}
					>
						Отменить
					</button>
				</div>
			)}

			{isActive && canChange && (
				<p className='mt-2 text-[12px] text-copy/70'>
					Перенести или отменить запись можно не позднее чем за 2 часа до
					начала.
				</p>
			)}
			{isActive && currentTime !== null && !canChange && (
				<p className='mt-2 text-sm text-copy/70'>
					Перенос и отмена недоступны менее чем за 2 часа до начала.
				</p>
			)}

			{isReschedulingOpen && (
				<form
					onSubmit={submitReschedule}
					className='mt-3 grid grid-cols-2 gap-2'
				>
					<label className='text-sm'>
						Новая дата
						<Select
							value={newDate || undefined}
							onChange={value => {
								setNewDate(value)
								setNewStartAt('')
							}}
							options={availableDates
								.filter(date => date.available)
								.map(date => ({
									value: date.date,
									label: dateOptionLabel(date.date)
								}))}
							placeholder='Выберите свободную дату'
							loading={isLoadingDates}
							disabled={isRescheduling || isLoadingDates}
							size='medium'
							className='schedule-create-select appointment-reschedule-select mt-1 w-full'
							classNames={{
								popup: { root: 'appointment-reschedule-select-popup' }
							}}
						/>
					</label>
					<label className='text-sm'>
						Новое время
						<Select
							value={newStartAt || undefined}
							onChange={setNewStartAt}
							options={availableSlots.map(slot => ({
								value: slot.startAt,
								label: timeFormatter.format(new Date(slot.startAt))
							}))}
							placeholder='Выберите время'
							loading={isLoadingSlots}
							disabled={
								isRescheduling || !newDate || isLoadingSlots || isSlotsError
							}
							size='medium'
							className='schedule-create-select appointment-reschedule-select mt-1 w-full'
							classNames={{
								popup: { root: 'appointment-reschedule-select-popup' }
							}}
						/>
					</label>
					{(isDatesError || isSlotsError) && (
						<p className='col-span-2 text-sm text-red-400'>
							Не удалось загрузить доступные слоты. Обновите страницу и
							попробуйте снова.
						</p>
					)}
					{newDate &&
						!isLoadingSlots &&
						!isSlotsError &&
						availableSlots.length === 0 && (
							<p className='col-span-2 text-sm text-copy/70'>
								На выбранную дату нет свободного времени.
							</p>
						)}
					<button
						type='submit'
						disabled={isRescheduling || !newStartAt}
						className='col-span-2 cursor-pointer bg-button px-3 py-2 text-base uppercase text-copy disabled:cursor-not-allowed disabled:opacity-50'
					>
						{isRescheduling ? 'Переносим...' : 'Подтвердить перенос'}
					</button>
					<button
						type='button'
						disabled={isRescheduling}
						onClick={() => setIsReschedulingOpen(false)}
						className='col-span-2 cursor-pointer px-3 py-1 text-sm text-copy/70 disabled:cursor-not-allowed disabled:opacity-50'
					>
						Не переносить
					</button>
				</form>
			)}
		</div>
	)
}
