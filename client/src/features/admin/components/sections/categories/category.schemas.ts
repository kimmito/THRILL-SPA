import z from 'zod'

export const CategorySchema = z.object({
	name: z.string().trim().min(2, 'Минимальная длина 2 символа'),
	slug: z.string().trim().min(1, 'Укажите slug'),
	sortOrder: z.number().int().min(0)
})

export const CategoryCreateSchema = CategorySchema
export const CategoryUpdateSchema = CategorySchema.partial()

export type CategoryFormValues = z.input<typeof CategorySchema>
export type CategorySubmitValues = z.output<typeof CategorySchema>
export type CategoryCreateSubmitValues = z.output<typeof CategoryCreateSchema>
export type CategoryUpdateSubmitValues = z.output<typeof CategoryUpdateSchema>
