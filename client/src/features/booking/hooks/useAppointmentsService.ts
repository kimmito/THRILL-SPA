import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import { AppointmentsService } from '../services/appointments.service'
import type { CreateAppointmentProps } from '../types/booking.types'

export const useCreateAppointment = () => {
	const queryClient = useQueryClient()
	const { mutate: createAppointment, isPending: isCreating } = useMutation({
		mutationKey: ['appointment', 'create'],
		mutationFn: (data: CreateAppointmentProps) =>
			AppointmentsService.createAppointment(data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['appointments', 'my'] })
		}
	})

	return { createAppointment, isCreating }
}

export const useGetMyAppointments = () => {
	const {
		data: appointments,
		isLoading,
		isError
	} = useQuery({
		queryKey: ['appointments', 'my'],
		queryFn: () => AppointmentsService.getMyAppointments()
	})
	return { appointments, isLoading, isError }
}
export const useCancelMyAppointment = () => {
	const queryClient = useQueryClient()
	const { mutate: cancelAppointment, isPending: isCancelling } = useMutation({
		mutationKey: ['appointment', 'cancel'],
		mutationFn: (appointmentId: number) =>
			AppointmentsService.cancelMyAppointment(appointmentId),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['appointments', 'my'] })
		}
	})

	return { cancelAppointment, isCancelling }
}

export const useRescheduleMyAppointment = () => {
	const queryClient = useQueryClient()
	const { mutate: rescheduleAppointment, isPending: isRescheduling } =
		useMutation({
			mutationKey: ['appointment', 'reschedule'],
			mutationFn: ({
				appointmentId,
				startAt
			}: {
				appointmentId: number
				startAt: string
			}) => AppointmentsService.rescheduleMyAppointment(appointmentId, startAt),
			onSuccess: async () => {
				toast.success('Запись перенесена')
				await Promise.all([
					queryClient.invalidateQueries({ queryKey: ['appointments', 'my'] }),
					queryClient.invalidateQueries({
						queryKey: ['admin', 'appointments', 'all']
					})
				])
			}
		})

	return { rescheduleAppointment, isRescheduling }
}
