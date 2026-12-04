import { getAdminStaffScheduleUrl } from '@/config/api.config'

import { request } from '@/api/request.api'

export type AdminStaffSchedule = {
	id: number
	staffId: number
	dayOfWeek: number
	startMinute: number
	endMinute: number
}

type StaffScheduleInput = Pick<
	AdminStaffSchedule,
	'dayOfWeek' | 'startMinute' | 'endMinute'
>

type StaffScheduleUpdateInput = Pick<
	AdminStaffSchedule,
	'startMinute' | 'endMinute'
>

export const AdminScheduleService = {
	async getStaffSchedules(staffId: number) {
		return request<AdminStaffSchedule[]>({
			url: getAdminStaffScheduleUrl(staffId),
			method: 'GET'
		})
	},

	async createStaffSchedule(staffId: number, data: StaffScheduleInput) {
		return request<AdminStaffSchedule>({
			url: getAdminStaffScheduleUrl(staffId),
			method: 'POST',
			data
		})
	},

	async updateStaffSchedule(
		staffId: number,
		scheduleId: number,
		data: StaffScheduleUpdateInput
	) {
		return request<AdminStaffSchedule>({
			url: `${getAdminStaffScheduleUrl(staffId)}/${scheduleId}`,
			method: 'PATCH',
			data
		})
	},

	async deleteStaffSchedule(staffId: number, scheduleId: number) {
		return request<void>({
			url: `${getAdminStaffScheduleUrl(staffId)}/${scheduleId}`,
			method: 'DELETE'
		})
	}
}
