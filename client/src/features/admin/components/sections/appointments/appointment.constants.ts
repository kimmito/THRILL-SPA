import type { AppointmentStatus } from '@/features/booking/types/booking.types'

export const appointmentStatusLabels: Record<AppointmentStatus, string> = {
	PENDING: 'Ожидает подтверждения',
	CONFIRMED: 'Подтверждена',
	CANCELLED: 'Отменена',
	COMPLETED: 'Завершена',
	NOT_COME: 'Не пришёл'
}

export const appointmentStatusOptions: {
	value: AppointmentStatus
	label: string
}[] = [
	{ value: 'PENDING', label: appointmentStatusLabels.PENDING },
	{ value: 'CONFIRMED', label: appointmentStatusLabels.CONFIRMED },
	{ value: 'CANCELLED', label: appointmentStatusLabels.CANCELLED },
	{ value: 'COMPLETED', label: appointmentStatusLabels.COMPLETED },
	{ value: 'NOT_COME', label: appointmentStatusLabels.NOT_COME }
]

export const activeAppointmentStatuses: AppointmentStatus[] = [
	'PENDING',
	'CONFIRMED'
]

export const formatAppointmentDateTime = (value: string) =>
	new Date(value).toLocaleString('ru-RU', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit'
	})
