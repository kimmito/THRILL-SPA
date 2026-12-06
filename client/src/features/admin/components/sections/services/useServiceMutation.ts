import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import { ServiceService } from '@/services/service.service'

import type {
	ServiceCreateSubmitValues,
	ServiceUpdateSubmitValues
} from './service.schemas'

export const useServiceMutation = () => {
	const queryClient = useQueryClient()
	const invalidateServices = async () => {
		await Promise.all([
			queryClient.invalidateQueries({ queryKey: ['admin', 'services'] }),
			queryClient.invalidateQueries({ queryKey: ['admin', 'staff'] }),
			queryClient.invalidateQueries({ queryKey: ['services'] }),
			queryClient.invalidateQueries({ queryKey: ['service'] })
		])
	}

	const createService = useMutation({
		mutationFn: (data: ServiceCreateSubmitValues) =>
			ServiceService.createService(data),
		mutationKey: ['admin', 'services', 'create'],
		async onSuccess() {
			toast.success('Услуга успешно создана')
			await invalidateServices()
		},
		onError() {
			toast.error('Не удалось создать услугу')
		}
	})
	const updateService = useMutation({
		mutationFn: ({
			serviceId,
			data
		}: {
			serviceId: number
			data: ServiceUpdateSubmitValues
		}) => ServiceService.updateService({ serviceId, data }),
		mutationKey: ['admin', 'services', 'update'],
		async onSuccess() {
			toast.success('Изменения услуги сохранены')
			await invalidateServices()
		},
		onError() {
			toast.error('Не удалось сохранить услугу')
		}
	})
	const deleteService = useMutation({
		mutationFn: (serviceId: number) => ServiceService.deleteService(serviceId),
		mutationKey: ['admin', 'services', 'delete'],
		async onSuccess() {
			toast.success('Услуга удалена')
			await invalidateServices()
		},
		onError() {
			toast.error('Не удалось удалить услугу')
		}
	})

	return { createService, updateService, deleteService }
}
