import z from 'zod'

export const StaffSchema = z.object({
	name: z.string().trim().min(2, 'Минимальная длина 2 символа'),
	role: z.string().trim().min(2, 'Минимальная длина 2 символа'),
	photoPath: z.string().trim().min(1, 'Укажите ссылку на фото'),
	isActive: z.boolean(),
	sortOrder: z.number().int().min(0),
	serviceIds: z.array(z.number().int().positive())
})

export const StaffCreateSchema = StaffSchema
export const StaffUpdateSchema = StaffSchema.partial()

export type StaffFormValues = z.input<typeof StaffSchema>
export type StaffSubmitValues = z.output<typeof StaffSchema>
export type StaffCreateSubmitValues = z.output<typeof StaffCreateSchema>
export type StaffUpdateSubmitValues = z.output<typeof StaffUpdateSchema>
