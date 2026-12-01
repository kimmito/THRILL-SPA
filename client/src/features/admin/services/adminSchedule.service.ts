import { getAdminStaffScheduleUrl } from '@/config/api.config'
import { request } from '@/api/request.api'

export type AdminStaffSchedule = {
	id: number
	staffId: number
	dayOfWeek: number
	startMinute: number
	endMinute: number
}

export const AdminScheduleService = {
	async getStaffSchedules(staffId: number) {
		return request<AdminStaffSchedule[]>({
			url: getAdminStaffScheduleUrl(staffId),
			method: 'GET'
		})
	}
}
