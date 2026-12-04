import z from 'zod'

const timeToMinutes = z
	.string()
	.regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, 'Введите корректное время')
	.transform(time => {
		const [hours, minutes] = time.split(':').map(Number)
		return hours * 60 + minutes
	})

const scheduleTimeFields = {
	startMinute: timeToMinutes,
	endMinute: timeToMinutes
}

const hasValidTimeRange = (values: {
	startMinute: number
	endMinute: number
}) => values.endMinute > values.startMinute

const timeRangeError = {
	path: ['endMinute'],
	message: 'Время окончания должно быть позже начала'
}

export const ScheduleSettingsSchema = z
	.object(scheduleTimeFields)
	.refine(hasValidTimeRange, timeRangeError)

export const ScheduleCreateSchema = z
	.object({
		...scheduleTimeFields,
		staffId: z.number().int().positive('Выберите сотрудника'),
		dayOfWeek: z.number().int().min(0).max(6)
	})
	.refine(hasValidTimeRange, timeRangeError)
	.transform(({ staffId, ...data }) => ({ staffId, data }))

export type ScheduleSettingsFormValues = z.input<typeof ScheduleSettingsSchema>
export type ScheduleSettingsSubmitValues = z.output<
	typeof ScheduleSettingsSchema
>
export type ScheduleCreateFormValues = z.input<typeof ScheduleCreateSchema>
export type ScheduleCreateSubmitValues = z.output<typeof ScheduleCreateSchema>
