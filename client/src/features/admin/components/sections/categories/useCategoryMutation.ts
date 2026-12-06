import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import { CategoryService } from '@/services/category.service'

import type {
	CategoryCreateSubmitValues,
	CategoryUpdateSubmitValues
} from './category.schemas'

export const useCategoryMutation = () => {
	const queryClient = useQueryClient()
	const invalidateCategories = async () => {
		await Promise.all([
			queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] }),
			queryClient.invalidateQueries({ queryKey: ['category'] })
		])
	}

	const createCategory = useMutation({
		mutationFn: (data: CategoryCreateSubmitValues) =>
			CategoryService.createCategory(data),
		mutationKey: ['admin', 'categories', 'create'],
		async onSuccess() {
			toast.success('Категория успешно создана')
			await invalidateCategories()
		},
		onError() {
			toast.error('Не удалось создать категорию')
		}
	})
	const updateCategory = useMutation({
		mutationFn: ({
			categoryId,
			data
		}: {
			categoryId: number
			data: CategoryUpdateSubmitValues
		}) => CategoryService.updateCategory({ categoryId, data }),
		mutationKey: ['admin', 'categories', 'update'],
		async onSuccess() {
			toast.success('Изменения категории сохранены')
			await invalidateCategories()
		},
		onError() {
			toast.error('Не удалось сохранить категорию')
		}
	})
	const deleteCategory = useMutation({
		mutationFn: (categoryId: number) =>
			CategoryService.deleteCategory(categoryId),
		mutationKey: ['admin', 'categories', 'delete'],
		async onSuccess() {
			toast.success('Категория удалена')
			await invalidateCategories()
		},
		onError() {
			toast.error('Не удалось удалить категорию')
		}
	})

	return { createCategory, updateCategory, deleteCategory }
}
