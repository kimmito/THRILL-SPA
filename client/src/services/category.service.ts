import type { AdminCategory, Category } from '@/types/category.type'

import { getCategoryUrl } from '@/config/api.config'

import { request } from '@/api/request.api'
import type {
	CategoryCreateSubmitValues,
	CategoryUpdateSubmitValues
} from '@/features/admin/components/sections/categories/category.schemas'

export const CategoryService = {
	async getAll() {
		return request<Category[]>({
			url: getCategoryUrl(''),
			method: 'GET'
		})
	},
	async getAllForAdmin() {
		return request<AdminCategory[]>({
			url: getCategoryUrl('/admin'),
			method: 'GET'
		})
	},
	async createCategory(data: CategoryCreateSubmitValues) {
		return request<AdminCategory>({
			url: getCategoryUrl('/admin/create'),
			method: 'POST',
			data
		})
	},
	async updateCategory({
		categoryId,
		data
	}: {
		categoryId: number
		data: CategoryUpdateSubmitValues
	}) {
		return request<AdminCategory>({
			url: getCategoryUrl(`/admin/update/${categoryId}`),
			method: 'PATCH',
			data
		})
	},
	async deleteCategory(categoryId: number) {
		return request<AdminCategory>({
			url: getCategoryUrl(`/admin/delete/${categoryId}`),
			method: 'DELETE'
		})
	}
}
