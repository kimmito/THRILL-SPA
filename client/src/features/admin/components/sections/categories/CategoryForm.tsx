import { zodResolver } from '@hookform/resolvers/zod'
import { Form, Input, InputNumber } from 'antd'
import { useEffect, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'

import type { AdminCategory } from '@/types/category.type'

import {
	CategorySchema,
	type CategoryFormValues,
	type CategorySubmitValues
} from './category.schemas'

interface CategoryFormProps {
	category: AdminCategory | null
	formId: string
	onSubmit: (values: CategorySubmitValues) => void
	isEditing: boolean
	isSaving: boolean
}

const formItemClass =
	'!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
const inputClass = '!h-14 !border-line !bg-dark !px-4 !text-[20px] !text-copy'

export const CategoryForm = ({
	category,
	formId,
	onSubmit,
	isEditing,
	isSaving
}: CategoryFormProps) => {
	const defaultValues = useMemo(
		() => ({
			name: category?.name ?? '',
			slug: category?.slug ?? '',
			sortOrder: category?.sortOrder ?? 0
		}),
		[category]
	)
	const {
		control,
		handleSubmit,
		reset,
		formState: { errors }
	} = useForm<CategoryFormValues>({
		defaultValues,
		resolver: zodResolver(CategorySchema)
	})

	useEffect(() => {
		if (!isEditing) reset(defaultValues)
	}, [defaultValues, isEditing, reset])

	return (
		<Form layout='vertical' component={false}>
			<form id={formId} onSubmit={handleSubmit(onSubmit)}>
				<div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
					<Form.Item
						label='Название'
						validateStatus={errors.name ? 'error' : undefined}
						help={errors.name?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='name'
							render={({ field }) => (
								<Input
									{...field}
									size='large'
									disabled={!isEditing || isSaving}
									className={inputClass}
								/>
							)}
						/>
					</Form.Item>
					<Form.Item
						label='Slug'
						validateStatus={errors.slug ? 'error' : undefined}
						help={errors.slug?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='slug'
							render={({ field }) => (
								<Input
									{...field}
									size='large'
									disabled={!isEditing || isSaving}
									className={inputClass}
								/>
							)}
						/>
					</Form.Item>
					<Form.Item
						label='Порядок сортировки'
						validateStatus={errors.sortOrder ? 'error' : undefined}
						help={errors.sortOrder?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='sortOrder'
							render={({ field }) => (
								<InputNumber
									ref={field.ref}
									value={field.value ?? 0}
									onChange={value => field.onChange(value ?? 0)}
									onBlur={field.onBlur}
									min={0}
									precision={0}
									size='large'
									disabled={!isEditing || isSaving}
									className={`${inputClass} w-full`}
								/>
							)}
						/>
					</Form.Item>
				</div>
			</form>
		</Form>
	)
}
