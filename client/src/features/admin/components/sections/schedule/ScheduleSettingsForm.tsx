import { zodResolver } from '@hookform/resolvers/zod'
import { Form, Input } from 'antd'
import { useEffect, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'

import type { AdminScheduleRow } from '../../../hooks/useAdminSchedules'

import {
	type ScheduleSettingsFormValues,
	ScheduleSettingsSchema,
	type ScheduleSettingsSubmitValues
} from './schedule.schemas'

interface ScheduleSettingsFormProps {
	schedule: AdminScheduleRow
	formId: string
	formatTime: (minutes: number) => string
	onSubmit: (values: ScheduleSettingsSubmitValues) => void
	isEditing: boolean
	isSaving: boolean
}

const formItemClass =
	'!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
const inputClass =
	'!h-14 !border-line !bg-dark !px-4 !text-[20px] !text-copy [&::-webkit-calendar-picker-indicator]:h-7 [&::-webkit-calendar-picker-indicator]:w-7 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:[filter:brightness(0)_saturate(100%)_invert(91%)]'

export const ScheduleSettingsForm = ({
	schedule,
	formId,
	formatTime,
	onSubmit,
	isEditing,
	isSaving
}: ScheduleSettingsFormProps) => {
	const defaultValues = useMemo(
		() => ({
			startMinute: formatTime(schedule.startMinute),
			endMinute:
				schedule.endMinute === 1440 ? '' : formatTime(schedule.endMinute)
		}),
		[formatTime, schedule.endMinute, schedule.startMinute]
	)
	const {
		control,
		handleSubmit,
		reset,
		formState: { errors }
	} = useForm<
		ScheduleSettingsFormValues,
		unknown,
		ScheduleSettingsSubmitValues
	>({
		defaultValues,
		resolver: zodResolver(ScheduleSettingsSchema)
	})

	useEffect(() => {
		if (!isEditing) reset(defaultValues)
	}, [defaultValues, isEditing, reset])

	return (
		<Form layout='vertical' component={false}>
			<form id={formId} onSubmit={handleSubmit(onSubmit)}>
				<div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
					<Form.Item
						label='Начало работы'
						labelCol={{ span: 24 }}
						wrapperCol={{ span: 24 }}
						validateStatus={errors.startMinute ? 'error' : undefined}
						help={errors.startMinute?.message}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='startMinute'
							render={({ field }) => (
								<Input
									{...field}
									type='time'
									size='large'
									disabled={!isEditing || isSaving}
									className={inputClass}
								/>
							)}
						/>
					</Form.Item>
					<Form.Item
						label='Окончание работы'
						labelCol={{ span: 24 }}
						wrapperCol={{ span: 24 }}
						validateStatus={errors.endMinute ? 'error' : undefined}
						help={
							errors.endMinute?.message ??
							(isEditing && schedule.endMinute === 1440
								? 'Укажите время до 23:59'
								: undefined)
						}
						className={formItemClass}
					>
						<Controller
							control={control}
							name='endMinute'
							render={({ field }) =>
								schedule.endMinute === 1440 && !isEditing ? (
									<div className='flex h-14 items-center border border-line bg-dark px-4 text-[20px] text-copy'>
										24:00
									</div>
								) : (
									<Input
										{...field}
										type='time'
										size='large'
										disabled={!isEditing || isSaving}
										className={inputClass}
									/>
								)
							}
						/>
					</Form.Item>
				</div>
			</form>
		</Form>
	)
}
