import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import type {
	ScheduleCreateSubmitValues,
	ScheduleSettingsSubmitValues
} from './schedule.schemas'
import {
	AdminScheduleService,
	type AdminStaffSchedule
} from '@/features/admin/services/adminSchedule.service'

export const useScheduleMutation = () => {
	const queryClient = useQueryClient()
	const { mutate: createSchedule, isPending: isCreatingSchedule } = useMutation(
		{
			mutationFn: ({ staffId, data }: ScheduleCreateSubmitValues) =>
				AdminScheduleService.createStaffSchedule(staffId, data),
			mutationKey: ['create schedule'],
			async onSuccess(_data, { staffId }) {
				toast.success('Расписание успешно создано.')
				await queryClient.invalidateQueries({
					queryKey: ['admin', 'staff', staffId, 'schedule']
				})
			}
		}
	)
	const { mutate: updateSchedule, isPending: isUpdatingSchedule } = useMutation(
		{
			mutationFn: ({
				staffId,
				scheduleId,
				data
			}: {
				staffId: number
				scheduleId: number
				data: ScheduleSettingsSubmitValues
			}) => AdminScheduleService.updateStaffSchedule(staffId, scheduleId, data),
			mutationKey: ['update schedule'],
			async onSuccess(updatedSchedule, { staffId }) {
				toast.success('Расписание успешно обновлено.')
				const queryKey = ['admin', 'staff', staffId, 'schedule']
				queryClient.setQueryData<AdminStaffSchedule[]>(queryKey, current =>
					current?.map(schedule =>
						schedule.id === updatedSchedule.id ? updatedSchedule : schedule
					)
				)
				await queryClient.invalidateQueries({
					queryKey,
					exact: true
				})
			},
			onError() {
				toast.error('Не удалось обновить расписание.')
			}
		}
	)
	const { mutate: deleteSchedule, isPending: isDeletingSchedule } = useMutation({
		mutationFn: ({
			staffId,
			scheduleId
		}: {
			staffId: number
			scheduleId: number
		}) => AdminScheduleService.deleteStaffSchedule(staffId, scheduleId),
		mutationKey: ['delete schedule'],
		async onSuccess(_data, { staffId }) {
			toast.success('Расписание удалено.')
			await queryClient.invalidateQueries({
				queryKey: ['admin', 'staff', staffId, 'schedule'],
				exact: true
			})
		},
		onError() {
			toast.error('Не удалось удалить расписание.')
		}
	})
	return {
		createSchedule,
		isCreatingSchedule,
		updateSchedule,
		isUpdatingSchedule,
		deleteSchedule,
		isDeletingSchedule
	}
}
