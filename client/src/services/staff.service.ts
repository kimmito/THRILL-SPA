import type { AdminStaff, Staff } from '@/types/staff.type'

import { getStaffUrl } from '@/config/api.config'

import { request } from '@/api/request.api'
import type {
	StaffCreateSubmitValues,
	StaffUpdateSubmitValues
} from '@/features/admin/components/sections/staff/staff.schemas'

export const StaffService = {
	async getAll() {
		return request<Staff[]>({
			url: getStaffUrl(''),
			method: 'GET'
		})
	},
	async getAllForAdmin() {
		return request<AdminStaff[]>({
			url: getStaffUrl('/admin'),
			method: 'GET'
		})
	},
	async createStaff(data: StaffCreateSubmitValues) {
		return request<AdminStaff>({
			url: getStaffUrl('/admin/create'),
			method: 'POST',
			data
		})
	},
	async updateStaff({
		staffId,
		data
	}: {
		staffId: number
		data: StaffUpdateSubmitValues
	}) {
		return request<AdminStaff>({
			url: getStaffUrl(`/admin/update/${staffId}`),
			method: 'PATCH',
			data
		})
	},
	async deleteStaff(staffId: number) {
		return request<AdminStaff>({
			url: getStaffUrl(`/admin/delete/${staffId}`),
			method: 'DELETE'
		})
	},
	async getStaffByService(serviceId: number) {
		return request<Staff[]>({
			url: getStaffUrl(`/by-service/${serviceId}`),
			method: 'GET'
		})
	}
}
