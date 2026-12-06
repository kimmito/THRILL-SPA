import z from 'zod'

export const ServiceSchema = z.object({
	name: z.string().trim().min(2, 'Минимальная длина 2 символа'),
	slug: z.string().trim().min(1, 'Укажите slug'),
	categoryId: z.number().int().positive('Выберите категорию'),
	price: z.number().int().min(0, 'Цена не может быть отрицательной'),
	durationMinutes: z.number().int().positive('Длительность должна быть больше 0'),
	isActive: z.boolean(),
	isBookable: z.boolean(),
	sortOrder: z.number().int().min(0)
})

export const ServiceCreateSchema = ServiceSchema
export const ServiceUpdateSchema = ServiceSchema.partial()

export type ServiceFormValues = z.input<typeof ServiceSchema>
export type ServiceSubmitValues = z.output<typeof ServiceSchema>
export type ServiceCreateSubmitValues = z.output<typeof ServiceCreateSchema>
export type ServiceUpdateSubmitValues = z.output<typeof ServiceUpdateSchema>
