import { useQuery } from '@tanstack/react-query'

import { AdminAppointmentsService } from '../services/adminAppointments.service'

export const useAdminAppointments = () => {
	const { data: appointments, isLoading } = useQuery({
		queryKey: ['admin', 'appointments', 'all'],
		queryFn: () => AdminAppointmentsService.getAll()
	})
	return { appointments: appointments ?? [], isLoading }
}
