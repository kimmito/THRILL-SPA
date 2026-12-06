import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import { StaffService } from '@/services/staff.service'

import type {
	StaffCreateSubmitValues,
	StaffUpdateSubmitValues
} from './staff.schemas'

export const useStaffMutation = () => {
	const queryClient = useQueryClient()
	const invalidateStaff = async () => {
		await Promise.all([
			queryClient.invalidateQueries({ queryKey: ['admin', 'staff'] }),
			queryClient.invalidateQueries({ queryKey: ['staff'] })
		])
	}

	const createStaff = useMutation({
		mutationFn: (data: StaffCreateSubmitValues) =>
			StaffService.createStaff(data),
		mutationKey: ['admin', 'staff', 'create'],
		async onSuccess() {
			toast.success('Сотрудник успешно создан')
			await invalidateStaff()
		},
		onError() {
			toast.error('Не удалось создать сотрудника')
		}
	})
	const updateStaff = useMutation({
		mutationFn: ({
			staffId,
			data
		}: {
			staffId: number
			data: StaffUpdateSubmitValues
		}) => StaffService.updateStaff({ staffId, data }),
		mutationKey: ['admin', 'staff', 'update'],
		async onSuccess() {
			toast.success('Изменения сотрудника сохранены')
			await invalidateStaff()
		},
		onError() {
			toast.error('Не удалось сохранить сотрудника')
		}
	})
	const deleteStaff = useMutation({
		mutationFn: (staffId: number) => StaffService.deleteStaff(staffId),
		mutationKey: ['admin', 'staff', 'delete'],
		async onSuccess() {
			toast.success('Сотрудник удалён')
			await invalidateStaff()
		},
		onError() {
			toast.error('Не удалось удалить сотрудника')
		}
	})

	return { createStaff, updateStaff, deleteStaff }
}
