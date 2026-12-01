import { getAppointmentUrl } from '@/config/api.config'

import { request } from '@/api/request.api'

import type { Appointment } from '@/features/booking/types/booking.types'

export const AdminAppointmentsService = {
	async getAll() {
		return request<Appointment[]>({
			url: getAppointmentUrl('/admin/all'),
			method: 'GET'
		})
	},

	async cancelAppointment(appointmentId: number) {
		return request<void>({
			url: getAppointmentUrl(`/admin/cancel/${appointmentId}`),
			method: 'PATCH'
		})
	}
}
