import { zodResolver } from '@hookform/resolvers/zod'
import { Checkbox, Form, Input, InputNumber, Select } from 'antd'
import { useEffect, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'

import type { AdminCategory } from '@/types/category.type'
import type { Service } from '@/types/service.type'

import '../schedule/ScheduleCreateForm.css'
import {
	ServiceSchema,
	type ServiceFormValues,
	type ServiceSubmitValues
} from './service.schemas'

interface ServiceFormProps {
	service: Service | null
	categories: AdminCategory[]
	formId: string
	onSubmit: (values: ServiceSubmitValues) => void
	isEditing: boolean
	isSaving: boolean
}

const formItemClass =
	'!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
const inputClass = '!h-14 !border-line !bg-dark !px-4 !text-[20px] !text-copy'

export const ServiceForm = ({
	service,
	categories,
	formId,
	onSubmit,
	isEditing,
	isSaving
}: ServiceFormProps) => {
	const defaultValues = useMemo(
		() => ({
			name: service?.name ?? '',
			slug: service?.slug ?? '',
			categoryId: service?.categoryId ?? 0,
			price: service?.price ?? 0,
			durationMinutes: service?.durationMinutes ?? 60,
			isActive: service?.isActive ?? true,
			isBookable: service?.isBookable ?? true,
			sortOrder: service?.sortOrder ?? 0
		}),
		[service]
	)
	const {
		control,
		handleSubmit,
		reset,
		formState: { errors }
	} = useForm<ServiceFormValues>({
		defaultValues,
		resolver: zodResolver(ServiceSchema)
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
						label='Категория'
						validateStatus={errors.categoryId ? 'error' : undefined}
						help={errors.categoryId?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='categoryId'
							render={({ field }) => (
								<Select
									ref={field.ref}
									value={field.value || undefined}
									onChange={field.onChange}
									onBlur={field.onBlur}
									placeholder='Выберите категорию'
									options={categories.map(category => ({
										value: category.id,
										label: category.name
									}))}
									size='large'
									disabled={!isEditing || isSaving}
									className='schedule-create-select w-full'
									classNames={{
										popup: { root: 'schedule-create-select-popup' }
									}}
								/>
							)}
						/>
					</Form.Item>
					<Form.Item
						label='Цена'
						validateStatus={errors.price ? 'error' : undefined}
						help={errors.price?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='price'
							render={({ field }) => (
								<InputNumber
									ref={field.ref}
									value={field.value}
									onChange={value => field.onChange(value ?? undefined)}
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
					<Form.Item
						label='Длительность (мин.)'
						validateStatus={errors.durationMinutes ? 'error' : undefined}
						help={errors.durationMinutes?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='durationMinutes'
							render={({ field }) => (
								<InputNumber
									ref={field.ref}
									value={field.value ?? 0}
									onChange={value => field.onChange(value ?? 0)}
									onBlur={field.onBlur}
									min={1}
									precision={0}
									size='large'
									disabled={!isEditing || isSaving}
									className={`${inputClass} w-full`}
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
					<Form.Item className='sm:col-span-2'>
						<div className='flex flex-wrap gap-6'>
							<Controller
								control={control}
								name='isActive'
								render={({ field }) => (
									<Checkbox
										checked={field.value}
										onChange={event => field.onChange(event.target.checked)}
										disabled={!isEditing || isSaving}
									>
										Активна
									</Checkbox>
								)}
							/>
							<Controller
								control={control}
								name='isBookable'
								render={({ field }) => (
									<Checkbox
										checked={field.value}
										onChange={event => field.onChange(event.target.checked)}
										disabled={!isEditing || isSaving}
									>
										Доступна для записи
									</Checkbox>
								)}
							/>
						</div>
					</Form.Item>
				</div>
			</form>
		</Form>
	)
}
