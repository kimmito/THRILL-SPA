import { zodResolver } from '@hookform/resolvers/zod'
import { Form, Input, Select } from 'antd'
import { Controller, useForm } from 'react-hook-form'

import './ScheduleCreateForm.css'

import { daysOfWeek } from './schedule.constants'
import {
	type ScheduleCreateFormValues,
	ScheduleCreateSchema,
	type ScheduleCreateSubmitValues
} from './schedule.schemas'
import { useStaff } from '@/pages/home/staffSection/useStaff'

interface ScheduleCreateFormProps {
	onSubmit: (values: ScheduleCreateSubmitValues) => void
	isSaving: boolean
}

export const ScheduleCreateForm = ({
	onSubmit,
	isSaving
}: ScheduleCreateFormProps) => {
	const { staff, isLoading: isStaffLoading } = useStaff()
	const {
		control,
		handleSubmit,
		formState: { errors }
	} = useForm<ScheduleCreateFormValues, unknown, ScheduleCreateSubmitValues>({
		defaultValues: {
			staffId: 0,
			dayOfWeek: 1,
			startMinute: '08:00',
			endMinute: '20:00'
		},
		resolver: zodResolver(ScheduleCreateSchema)
	})

	return (
		<div className='space-y-6'>
			<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
				<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
					Расписание
				</p>
				<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
					Новый элемент расписания
				</h2>
			</div>

			<Form layout='vertical' component={false}>
				<form id='schedule-create-form' onSubmit={handleSubmit(onSubmit)}>
					<Form.Item
						label='Сотрудник'
						labelCol={{ span: 24 }}
						wrapperCol={{ span: 24 }}
						validateStatus={errors.staffId ? 'error' : undefined}
						help={errors.staffId?.message}
						className='!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
					>
						<Controller
							control={control}
							name='staffId'
							render={({ field }) => (
								<Select
									ref={field.ref}
									value={field.value || undefined}
									onChange={field.onChange}
									onBlur={field.onBlur}
									placeholder='Выберите сотрудника'
									options={staff.map(member => ({
										value: member.id,
										label: member.name
									}))}
									loading={isStaffLoading}
									disabled={isSaving || isStaffLoading}
									size='large'
									className='schedule-create-select w-full'
									classNames={{
										popup: { root: 'schedule-create-select-popup' }
									}}
								/>
							)}
						/>
					</Form.Item>

					<Form.Item
						label='День недели'
						labelCol={{ span: 24 }}
						wrapperCol={{ span: 24 }}
						validateStatus={errors.dayOfWeek ? 'error' : undefined}
						help={errors.dayOfWeek?.message}
						className='!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
					>
						<Controller
							control={control}
							name='dayOfWeek'
							render={({ field }) => (
								<Select
									ref={field.ref}
									value={field.value}
									onChange={field.onChange}
									onBlur={field.onBlur}
									options={daysOfWeek.map((label, value) => ({
										value,
										label
									}))}
									disabled={isSaving}
									size='large'
									className='schedule-create-select w-full'
									classNames={{
										popup: { root: 'schedule-create-select-popup' }
									}}
								/>
							)}
						/>
					</Form.Item>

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
										disabled={isSaving}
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
							help={errors.endMinute?.message}
							className='!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
						>
							<Controller
								control={control}
								name='endMinute'
								render={({ field }) => (
									<Input
										{...field}
										type='time'
										size='large'
										disabled={isSaving}
										className='!h-14 !border-line !bg-dark !px-4 !text-[20px] !text-copy [&::-webkit-calendar-picker-indicator]:h-7 [&::-webkit-calendar-picker-indicator]:w-7 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:[filter:brightness(0)_saturate(100%)_invert(91%)]'
									/>
								)}
							/>
						</Form.Item>
					</div>
				</form>
			</Form>
		</div>
	)
}
