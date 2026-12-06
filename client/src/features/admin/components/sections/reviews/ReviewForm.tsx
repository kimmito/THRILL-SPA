import { zodResolver } from '@hookform/resolvers/zod'
import { Checkbox, Form, Input, InputNumber, Select } from 'antd'
import { useEffect, useMemo } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'

import type { Review } from '@/types/review.type'

import './ReviewForm.css'
import {
	type ReviewFormValues,
	ReviewFormSchema,
	type ReviewSubmitValues
} from './review.schemas'
import { useStaff } from '@/pages/home/staffSection/useStaff'

interface ReviewFormProps {
	review: Review | null
	formId: string
	onSubmit: (values: ReviewSubmitValues) => void
	isEditing: boolean
	isSaving: boolean
}

const formItemClass =
	'!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
const inputClass = '!h-14 !border-line !bg-dark !px-4 !text-[20px] !text-copy'

const getDateInputValue = (value?: string) => {
	if (!value) return new Date().toISOString().slice(0, 10)

	const date = new Date(value)
	return Number.isNaN(date.getTime()) ? '' : value.slice(0, 10)
}

export const ReviewForm = ({
	review,
	formId,
	onSubmit,
	isEditing,
	isSaving
}: ReviewFormProps) => {
	const { staff, isLoading: isStaffLoading } = useStaff()
	const defaultValues = useMemo(
		() => ({
			author: review?.author ?? '',
			date: getDateInputValue(review?.date),
			stars: review?.stars ?? 5,
			text: review?.text ?? '',
			staffId: review?.staffId ?? undefined,
			withoutStaff: !review?.staffId,
			imagePath: review?.imagePath ?? '',
			sortOrder: review?.sortOrder ?? 0,
			isVisible: review?.isVisible ?? true
		}),
		[review]
	)
	const {
		control,
		handleSubmit,
		reset,
		setValue,
		formState: { errors }
	} = useForm<ReviewFormValues, unknown, ReviewSubmitValues>({
		defaultValues,
		resolver: zodResolver(ReviewFormSchema)
	})
	const isStaffUnspecified = useWatch({
		control,
		name: 'withoutStaff'
	})

	useEffect(() => {
		if (!isEditing) reset(defaultValues)
	}, [defaultValues, isEditing, reset])

	return (
		<Form layout='vertical' component={false}>
			<form id={formId} onSubmit={handleSubmit(onSubmit)}>
				<div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
					<Form.Item
						label='Автор'
						validateStatus={errors.author ? 'error' : undefined}
						help={errors.author?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='author'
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
						label='Дата'
						validateStatus={errors.date ? 'error' : undefined}
						help={errors.date?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='date'
							render={({ field }) => (
								<Input
									{...field}
									type='date'
									size='large'
									disabled={!isEditing || isSaving}
									className={`${inputClass} review-date-input`}
								/>
							)}
						/>
					</Form.Item>
					<Form.Item
						label='Оценка'
						validateStatus={errors.stars ? 'error' : undefined}
						help={errors.stars?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='stars'
							render={({ field }) => (
								<InputNumber
									ref={field.ref}
									value={field.value}
									onChange={value => field.onChange(value ?? undefined)}
									onBlur={field.onBlur}
									min={1}
									max={5}
									precision={0}
									size='large'
									disabled={!isEditing || isSaving}
									className={`${inputClass} w-full`}
								/>
							)}
						/>
					</Form.Item>
					<Form.Item
						label='Сотрудник'
						validateStatus={errors.staffId ? 'error' : undefined}
						help={errors.staffId?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='staffId'
							render={({ field }) => (
								<Select
									ref={field.ref}
									value={field.value}
									onChange={field.onChange}
									onBlur={field.onBlur}
									placeholder={
										isStaffUnspecified ? 'Не указано' : 'Выберите сотрудника'
									}
									options={staff.map(member => ({
										value: member.id,
										label: member.name
									}))}
									loading={isStaffLoading}
									size='large'
									disabled={!isEditing || isSaving || isStaffUnspecified}
									className='schedule-create-select review-staff-select w-full'
									classNames={{
										popup: { root: 'schedule-create-select-popup' }
									}}
								/>
							)}
						/>
						<Controller
							control={control}
							name='withoutStaff'
							render={({ field }) => (
								<Checkbox
									checked={field.value}
									onChange={event => {
										const checked = event.target.checked
										field.onChange(checked)
										if (checked) {
											setValue('staffId', undefined, {
												shouldDirty: true,
												shouldValidate: true
											})
										}
									}}
									disabled={!isEditing || isSaving}
									className='review-visibility-checkbox mt-3'
								>
									Не указывать мастера
								</Checkbox>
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
									precision={0}
									size='large'
									disabled={!isEditing || isSaving}
									className={`${inputClass} w-full`}
								/>
							)}
						/>
					</Form.Item>
					<Form.Item
						label='Ссылка на изображение'
						validateStatus={errors.imagePath ? 'error' : undefined}
						help={errors.imagePath?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='imagePath'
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
						label='Текст отзыва'
						validateStatus={errors.text ? 'error' : undefined}
						help={errors.text?.message}
						className={`${formItemClass} sm:col-span-2`}
					>
						<Controller
							control={control}
							name='text'
							render={({ field }) => (
								<Input.TextArea
									{...field}
									rows={5}
									maxLength={1000}
									showCount
									disabled={!isEditing || isSaving}
									className='!border-line !bg-dark !px-4 !py-3 !text-[18px] !text-copy'
								/>
							)}
						/>
					</Form.Item>
					<Form.Item className='sm:col-span-2'>
						<Controller
							control={control}
							name='isVisible'
							render={({ field }) => (
								<Checkbox
									checked={field.value}
									onChange={event => field.onChange(event.target.checked)}
									disabled={!isEditing || isSaving}
									className='review-visibility-checkbox'
								>
									Показывать отзыв на сайте
								</Checkbox>
							)}
						/>
					</Form.Item>
				</div>
			</form>
		</Form>
	)
}
