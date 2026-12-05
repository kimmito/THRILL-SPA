import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import {
	type AdminAppointmentInput,
	AdminAppointmentsService
} from '@/features/admin/services/adminAppointments.service'
import type { AppointmentStatus } from '@/features/booking/types/booking.types'

export const useAppointmentsMutation = () => {
	const queryClient = useQueryClient()
	const invalidateAppointments = async () => {
		await Promise.all([
			queryClient.invalidateQueries({
				queryKey: ['admin', 'appointments', 'all']
			}),
			queryClient.invalidateQueries({ queryKey: ['appointments', 'my'] })
		])
	}

	const createAppointment = useMutation({
		mutationFn: (data: AdminAppointmentInput) =>
			AdminAppointmentsService.createAppointment(data),
		onSuccess: async () => {
			toast.success('Запись создана')
			await invalidateAppointments()
		}
	})

	const updateAppointment = useMutation({
		mutationFn: ({
			appointmentId,
			data
		}: {
			appointmentId: number
			data: Partial<AdminAppointmentInput>
		}) => AdminAppointmentsService.updateAppointment(appointmentId, data),
		onSuccess: async () => {
			toast.success('Изменения записи сохранены')
			await invalidateAppointments()
		}
	})

	const updateAppointmentStatus = useMutation({
		mutationFn: ({
			appointmentId,
			status
		}: {
			appointmentId: number
			status: AppointmentStatus
		}) => AdminAppointmentsService.updateAppointment(appointmentId, { status }),
		onSuccess: async (_, { status }) => {
			toast.success(
				status === 'CONFIRMED' ? 'Запись подтверждена' : 'Статус записи изменён'
			)
			await invalidateAppointments()
		}
	})

	const cancelAppointment = useMutation({
		mutationFn: (appointmentId: number) =>
			AdminAppointmentsService.cancelAppointment(appointmentId),
		onSuccess: async () => {
			toast.success('Запись отменена')
			await invalidateAppointments()
		}
	})

	return {
		createAppointment,
		updateAppointment,
		updateAppointmentStatus,
		cancelAppointment
	}
}
