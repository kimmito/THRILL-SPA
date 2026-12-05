import { getAppointmentUrl } from '@/config/api.config'

import { request } from '@/api/request.api'

import type { AppointmentSettingsSubmitValues } from '@/features/admin/components/sections/appointments/appointment.schema'
import type { Appointment } from '@/features/booking/types/booking.types'

export type AdminAppointmentInput = AppointmentSettingsSubmitValues

export const AdminAppointmentsService = {
	async getAll() {
		return request<Appointment[]>({
			url: getAppointmentUrl('/admin/all'),
			method: 'GET'
		})
	},

	async createAppointment(data: AdminAppointmentInput) {
		return request<Appointment>({
			url: getAppointmentUrl('/admin/create'),
			method: 'POST',
			data
		})
	},

	async updateAppointment(
		appointmentId: number,
		data: Partial<AdminAppointmentInput>
	) {
		return request<Appointment>({
			url: getAppointmentUrl(`/admin/update/${appointmentId}`),
			method: 'PATCH',
			data
		})
	},

	async cancelAppointment(appointmentId: number) {
		return request<Appointment>({
			url: getAppointmentUrl(`/admin/cancel/${appointmentId}`),
			method: 'PATCH'
		})
	}
}
