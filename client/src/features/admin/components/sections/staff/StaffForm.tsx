import { zodResolver } from '@hookform/resolvers/zod'
import { Checkbox, Form, Input, InputNumber, Select } from 'antd'
import { useEffect, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'

import type { AdminStaff } from '@/types/staff.type'
import type { Service } from '@/types/service.type'

import '../schedule/ScheduleCreateForm.css'
import {
	StaffSchema,
	type StaffFormValues,
	type StaffSubmitValues
} from './staff.schemas'

interface StaffFormProps {
	staff: AdminStaff | null
	services: Service[]
	formId: string
	onSubmit: (values: StaffSubmitValues) => void
	isEditing: boolean
	isSaving: boolean
}

const formItemClass =
	'!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
const inputClass = '!h-14 !border-line !bg-dark !px-4 !text-[20px] !text-copy'

export const StaffForm = ({
	staff,
	services,
	formId,
	onSubmit,
	isEditing,
	isSaving
}: StaffFormProps) => {
	const defaultValues = useMemo(
		() => ({
			name: staff?.name ?? '',
			role: staff?.role ?? '',
			photoPath: staff?.photoPath ?? '',
			isActive: staff?.isActive ?? true,
			sortOrder: staff?.sortOrder ?? 0,
			serviceIds: staff?.services.map(service => service.id) ?? []
		}),
		[staff]
	)
	const {
		control,
		handleSubmit,
		reset,
		formState: { errors }
	} = useForm<StaffFormValues>({
		defaultValues,
		resolver: zodResolver(StaffSchema)
	})

	useEffect(() => {
		if (!isEditing) reset(defaultValues)
	}, [defaultValues, isEditing, reset])

	return (
		<Form layout='vertical' component={false}>
			<form id={formId} onSubmit={handleSubmit(onSubmit)}>
				<div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
					<Form.Item
						label='Имя'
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
						label='Должность'
						validateStatus={errors.role ? 'error' : undefined}
						help={errors.role?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='role'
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
						label='Ссылка на фото'
						validateStatus={errors.photoPath ? 'error' : undefined}
						help={errors.photoPath?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='photoPath'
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
						label='Услуги'
						validateStatus={errors.serviceIds ? 'error' : undefined}
						help={errors.serviceIds?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='serviceIds'
							render={({ field }) => (
								<Select
									ref={field.ref}
									mode='multiple'
									value={field.value}
									onChange={field.onChange}
									onBlur={field.onBlur}
									placeholder='Выберите услуги'
									options={services.map(service => ({
										value: service.id,
										label: service.name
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
						<Controller
							control={control}
							name='isActive'
							render={({ field }) => (
								<Checkbox
									checked={field.value}
									onChange={event => field.onChange(event.target.checked)}
									disabled={!isEditing || isSaving}
								>
									Активен
								</Checkbox>
							)}
						/>
					</Form.Item>
				</div>
			</form>
		</Form>
	)
}
