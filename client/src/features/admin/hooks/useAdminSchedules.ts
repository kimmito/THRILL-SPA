import { useMemo } from 'react'
import { useQueries } from '@tanstack/react-query'

import { useStaff } from '@/pages/home/staffSection/useStaff'

import {
	AdminScheduleService,
	type AdminStaffSchedule
} from '../services/adminSchedule.service'

export type AdminScheduleRow = AdminStaffSchedule & {
	staffName: string
}

export const useAdminSchedules = () => {
	const { staff, isLoading: isStaffLoading } = useStaff()
	const scheduleQueries = useQueries({
		queries: staff.map(member => ({
			queryKey: ['admin', 'staff', member.id, 'schedule'],
			queryFn: () => AdminScheduleService.getStaffSchedules(member.id),
			enabled: !isStaffLoading
		}))
	})

	const schedules = useMemo(
		() =>
			scheduleQueries.flatMap((query, index) =>
				(query.data ?? []).map(schedule => ({
					...schedule,
					staffName: staff[index].name
				}))
			),
		[scheduleQueries, staff]
	)

	return {
		schedules,
		isLoading:
			isStaffLoading || scheduleQueries.some(query => query.isLoading)
	}
}
