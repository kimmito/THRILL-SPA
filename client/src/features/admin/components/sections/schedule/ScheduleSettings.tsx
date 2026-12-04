import { zodResolver } from '@hookform/resolvers/zod'
import { Form, Input } from 'antd'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'

import type { AdminScheduleRow } from '../../../hooks/useAdminSchedules'

import {
	type ScheduleSettingsFormValues,
	ScheduleSettingsSchema,
	type ScheduleSettingsSubmitValues
} from './schedule.schemas'

interface ScheduleSettingsProps {
	schedule: AdminScheduleRow
	dayName: string
	formatTime: (minutes: number) => string
	onSubmit: (values: ScheduleSettingsSubmitValues) => void
	isEditing: boolean
	isSaving: boolean
}

export const ScheduleSettings = ({
	schedule,
	dayName,
	formatTime,
	onSubmit,
	isEditing,
	isSaving
}: ScheduleSettingsProps) => {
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
		defaultValues: {
			startMinute: formatTime(schedule.startMinute),
			endMinute:
				schedule.endMinute === 1440 ? '' : formatTime(schedule.endMinute)
		},
		resolver: zodResolver(ScheduleSettingsSchema)
	})

	useEffect(() => {
		if (!isEditing) {
			reset({
				startMinute: formatTime(schedule.startMinute),
				endMinute:
					schedule.endMinute === 1440 ? '' : formatTime(schedule.endMinute)
			})
		}
	}, [formatTime, isEditing, reset, schedule.endMinute, schedule.startMinute])

	return (
		<div className='space-y-6'>
			<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
				<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
					Расписание
				</p>
				<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
					{schedule.staffName}
				</h2>
			</div>

			<Form layout='vertical' component={false}>
				<form id='schedule-settings-form' onSubmit={handleSubmit(onSubmit)}>
					<div className='mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2'>
						<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
							<p className='text-xs uppercase tracking-wide text-[#a99bc9]'>
								День недели
							</p>
							<p className='mt-1 text-sm text-[#e8e8e8]'>{dayName}</p>
						</div>
						<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
							<p className='text-xs uppercase tracking-wide text-[#a99bc9]'>
								ID расписания
							</p>
							<p className='mt-1 font-mono text-sm text-[#e8e8e8]'>
								{schedule.id}
							</p>
						</div>
					</div>

					<div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
						<Form.Item
							label='Начало работы'
							labelCol={{ span: 24 }}
							wrapperCol={{ span: 24 }}
							validateStatus={errors.startMinute ? 'error' : undefined}
							help={errors.startMinute?.message}
							className='!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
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
										className='!h-14 !border-line !bg-dark !px-4 !text-[20px] !text-copy [&::-webkit-calendar-picker-indicator]:h-7 [&::-webkit-calendar-picker-indicator]:w-7 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:[filter:brightness(0)_saturate(100%)_invert(91%)]'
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
							className='!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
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
											className='!h-14 !border-line !bg-dark !px-4 !text-[20px] !text-copy [&::-webkit-calendar-picker-indicator]:h-7 [&::-webkit-calendar-picker-indicator]:w-7 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:[filter:brightness(0)_saturate(100%)_invert(91%)]'
										/>
									)
								}
							/>
						</Form.Item>
					</div>
				</form>
			</Form>
		</div>
	)
}
