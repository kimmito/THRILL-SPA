import { getAvailabilityUrl } from '@/config/api.config'

import { request } from '@/api/request.api'

import type { AvailableDates, AvailableSlots } from '../types/booking.types'

export const AvailabilityService = {
	async getAvailableDates(
		serviceId: number,
		staffId?: number,
		durationMinutes?: number,
		excludeAppointmentId?: number
	) {
		return request<AvailableDates>({
			url: getAvailabilityUrl(
				excludeAppointmentId != null ? '/admin/dates' : '/dates'
			),
			method: 'GET',
			params: {
				serviceId,
				...(staffId != null ? { staffId } : {}),
				...(durationMinutes != null ? { durationMinutes } : {}),
				...(excludeAppointmentId != null ? { excludeAppointmentId } : {})
			}
		})
	},

	async getAvailableSlots(
		serviceId: number,
		date: string,
		staffId?: number,
		durationMinutes?: number,
		excludeAppointmentId?: number
	) {
		return request<AvailableSlots>({
			url: getAvailabilityUrl(
				excludeAppointmentId != null ? '/admin/slots' : ''
			),
			method: 'GET',
			params: {
				serviceId,
				...(staffId != null ? { staffId } : {}),
				...(durationMinutes != null ? { durationMinutes } : {}),
				...(excludeAppointmentId != null ? { excludeAppointmentId } : {}),
				date
			}
		})
	}
}
