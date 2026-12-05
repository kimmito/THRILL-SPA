import z from 'zod'

const appointmentDate = z
	.string()
	.regex(/^\d{4}-\d{2}-\d{2}$/, 'Введите корректную дату')
	.refine(value => {
		const [year, month, day] = value.split('-').map(Number)
		const date = new Date(year, month - 1, day)

		return (
			date.getFullYear() === year &&
			date.getMonth() === month - 1 &&
			date.getDate() === day
		)
	}, 'Введите корректную дату')

const appointmentTime = z.iso.datetime({
	error: 'Выберите свободное время'
})

export const AppointmentSettingsSchema = z
	.object({
		name: z
			.string()
			.trim()
			.min(2, 'Имя должно содержать минимум 2 символа')
			.max(100),
		phone: z
			.string()
			.trim()
			.regex(
				/^\+7(?:[\s()-]*\d){10}$/,
				'Укажите телефон в формате +7 (900) 000-00-00'
			),
		guestEmail: z
			.string()
			.trim()
			.pipe(
				z.union([z.email({ error: 'Введите корректный email' }), z.literal('')])
			)
			.transform(value => value || null),
		comment: z
			.string()
			.trim()
			.max(1000, 'Комментарий не может быть длиннее 1000 символов'),
		serviceId: z.number().int().positive('Выберите услугу'),
		staffId: z.number().int().positive('Выберите сотрудника'),
		startDate: appointmentDate,
		startTime: appointmentTime,
		durationMinutes: z
			.number()
			.int()
			.min(1, 'Длительность должна быть не меньше минуты')
			.max(1440, 'Длительность не может превышать 24 часа'),
		price: z.number().int().min(0, 'Цена не может быть отрицательной'),
		status: z.enum([
			'PENDING',
			'CONFIRMED',
			'CANCELLED',
			'COMPLETED',
			'NOT_COME'
		])
	})
	.transform(({ startDate, startTime, ...values }) => ({
		...values,
		startAt: startDate.length > 0 ? startTime : ''
	}))

export type AppointmentSettingsFormValues = z.input<
	typeof AppointmentSettingsSchema
>
export type AppointmentSettingsSubmitValues = z.output<
	typeof AppointmentSettingsSchema
>
