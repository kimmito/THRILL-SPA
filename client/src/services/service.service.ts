import type { Service } from '@/types/service.type'

import { getServiceUrl } from '@/config/api.config'

import { request } from '@/api/request.api'
import type {
	ServiceCreateSubmitValues,
	ServiceUpdateSubmitValues
} from '@/features/admin/components/sections/services/service.schemas'

export const ServiceService = {
	async getAll() {
		return request<Service[]>({
			url: getServiceUrl(''),
			method: 'GET'
		})
	},
	async getAllForAdmin() {
		return request<Service[]>({
			url: getServiceUrl('/admin'),
			method: 'GET'
		})
	},
	async createService(data: ServiceCreateSubmitValues) {
		return request<Service>({
			url: getServiceUrl('/admin/create'),
			method: 'POST',
			data
		})
	},
	async updateService({
		serviceId,
		data
	}: {
		serviceId: number
		data: ServiceUpdateSubmitValues
	}) {
		return request<Service>({
			url: getServiceUrl(`/admin/update/${serviceId}`),
			method: 'PATCH',
			data
		})
	},
	async deleteService(serviceId: number) {
		return request<Service>({
			url: getServiceUrl(`/admin/delete/${serviceId}`),
			method: 'DELETE'
		})
	},
	async getByCategoryId(categoryId: number) {
		return request<Service[]>({
			url: getServiceUrl(`/category/${categoryId}`),
			method: 'GET'
		})
	},
	async getBySlug(slug: string) {
		return request<Service>({
			url: getServiceUrl(`/${slug}`),
			method: 'GET'
		})
	}
}
