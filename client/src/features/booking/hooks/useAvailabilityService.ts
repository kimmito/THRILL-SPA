import { useQuery } from '@tanstack/react-query'

import { AvailabilityService } from '../services/availability.service'

export const useAvailableDates = (
	serviceId: number,
	staffId?: number,
	durationMinutes?: number,
	excludeAppointmentId?: number,
	enabled = true
) => {
	const {
		data: availableDates,
		isLoading,
		isError
	} = useQuery({
		queryKey: [
			'dates',
			serviceId,
			staffId,
			durationMinutes,
			excludeAppointmentId
		],
		queryFn: () =>
			AvailabilityService.getAvailableDates(
				serviceId,
				staffId,
				durationMinutes,
				excludeAppointmentId
			),
		enabled: enabled && serviceId > 0
	})

	return { availableDates: availableDates?.dates ?? [], isLoading, isError }
}

export const useAvailableSlots = (
	serviceId: number,
	date: string | null,
	staffId?: number,
	durationMinutes?: number,
	excludeAppointmentId?: number,
	enabled = true
) => {
	const {
		data: availableSlots,
		isLoading,
		isError
	} = useQuery({
		queryKey: [
			'slots',
			serviceId,
			date,
			staffId,
			durationMinutes,
			excludeAppointmentId
		],
		queryFn: () => {
			if (!date) {
				throw new Error('Дата для получения слотов не выбрана')
			}

			return AvailabilityService.getAvailableSlots(
				serviceId,
				date,
				staffId,
				durationMinutes,
				excludeAppointmentId
			)
		},
		enabled: enabled && date !== null && serviceId > 0
	})

	return { availableSlots: availableSlots?.slots ?? [], isLoading, isError }
}
