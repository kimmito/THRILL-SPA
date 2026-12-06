import z from 'zod'

export const ReviewSchema = z.object({
	author: z
		.string()
		.trim()
		.min(2, 'Минимальная длина 2 символа')
		.max(100, 'Максимальная длина 100 символов'),
	date: z.iso.date({ error: 'Введите корректную дату' }),
	stars: z
		.number()
		.int()
		.min(1, 'Минимальная оценка 1')
		.max(5, 'Максимальная оценка 5'),
	text: z
		.string()
		.trim()
		.min(1, 'Введите текст отзыва')
		.max(1000, 'Максимальная длина 1000 символов'),
	staffId: z.number().int().positive().optional(),
	imagePath: z.string().trim().optional(),
	sortOrder: z.number().int().optional(),
	isVisible: z.boolean()
})

export const ReviewCreateSchema = ReviewSchema
export const ReviewUpdateSchema = ReviewSchema.partial()

export const ReviewFormSchema = ReviewSchema.extend({
	withoutStaff: z.boolean()
}).transform(({ withoutStaff, ...values }) => ({
		...values,
		staffId: withoutStaff ? undefined : values.staffId
}))

export type ReviewFormValues = z.input<typeof ReviewFormSchema>
export type ReviewSubmitValues = z.output<typeof ReviewFormSchema>
export type ReviewCreateSubmitValues = z.output<typeof ReviewCreateSchema>
export type ReviewUpdateSubmitValues = z.output<typeof ReviewUpdateSchema>
