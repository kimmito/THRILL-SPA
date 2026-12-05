import { zodResolver } from '@hookform/resolvers/zod'
import { Form, Input, InputNumber, Select } from 'antd'
import { useEffect, useMemo } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'

import type { Service } from '@/types/service.type'

import '../schedule/ScheduleCreateForm.css'

import { appointmentStatusOptions } from './appointment.constants'
import {
	type AppointmentSettingsFormValues,
	AppointmentSettingsSchema,
	type AppointmentSettingsSubmitValues
} from './appointment.schema'
import {
	useAvailableDates,
	useAvailableSlots
} from '@/features/booking/hooks/useAvailabilityService'
import type {
	Appointment,
	AvailableSlot
} from '@/features/booking/types/booking.types'
import { useStaffByService } from '@/pages/home/staffSection/useStaff'

interface AppointmentFormProps {
	appointment: Appointment | null
	services: Service[]
	formId: string
	isEditing: boolean
	isSaving: boolean
	onSubmit: (values: AppointmentSettingsSubmitValues) => void
}

const formItemClass =
	'!mb-6 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-label>label]:!text-lg [&_.ant-form-item-label>label]:!text-head'
const inputClass = '!h-14 !border-line !bg-dark !px-4 !text-[20px] !text-copy'

const dateInputValue = (value?: string) => {
	if (!value) return ''

	const date = new Date(value)
	if (Number.isNaN(date.getTime())) return ''

	const year = date.getFullYear()
	const month = String(date.getMonth() + 1).padStart(2, '0')
	const day = String(date.getDate()).padStart(2, '0')
	return `${year}-${month}-${day}`
}

const formatDateOption = (value: string) => {
	const [year, month, day] = value.split('-').map(Number)
	return new Date(year, month - 1, day).toLocaleDateString('ru-RU', {
		weekday: 'long',
		day: '2-digit',
		month: 'long'
	})
}

const formatTimeOption = (value: string) =>
	new Date(value).toLocaleTimeString('ru-RU', {
		hour: '2-digit',
		minute: '2-digit'
	})

export const AppointmentForm = ({
	appointment,
	services,
	formId,
	isEditing,
	isSaving,
	onSubmit
}: AppointmentFormProps) => {
	const service = services.find(item => item.id === appointment?.serviceId)
	const defaultValues = useMemo(
		() => ({
			name: appointment?.name ?? '',
			phone: appointment?.phone ?? '',
			guestEmail: appointment?.guestEmail ?? '',
			comment: appointment?.comment ?? '',
			serviceId: appointment?.serviceId ?? 0,
			staffId: appointment?.staffId ?? 0,
			startDate: dateInputValue(appointment?.startAt),
			startTime: appointment?.startAt ?? '',
			durationMinutes:
				appointment?.durationMinutesSnapshot ?? service?.durationMinutes ?? 0,
			price: appointment?.priceSnapshot ?? service?.price ?? 0,
			status: appointment?.status ?? 'PENDING'
		}),
		[appointment, service]
	)
	const {
		control,
		handleSubmit,
		formState: { errors },
		setValue,
		reset
	} = useForm<
		AppointmentSettingsFormValues,
		unknown,
		AppointmentSettingsSubmitValues
	>({
		defaultValues,
		resolver: zodResolver(AppointmentSettingsSchema)
	})

	useEffect(() => {
		if (!isEditing) reset(defaultValues)
	}, [defaultValues, isEditing, reset])
	const serviceId = useWatch({ control, name: 'serviceId' }) || 0
	const staffId = useWatch({ control, name: 'staffId' }) || 0
	const startDate = useWatch({ control, name: 'startDate' })
	const durationMinutes = useWatch({ control, name: 'durationMinutes' }) || 0
	const { staff, isLoading: isStaffLoading } = useStaffByService(
		serviceId || null
	)
	const {
		availableDates,
		isLoading: isLoadingDates,
		isError: isDatesError
	} = useAvailableDates(
		serviceId,
		staffId || undefined,
		durationMinutes || undefined,
		appointment?.id
	)
	const {
		availableSlots,
		isLoading: isLoadingSlots,
		isError: isSlotsError
	} = useAvailableSlots(
		serviceId,
		serviceId && staffId && startDate ? startDate : null,
		staffId || undefined,
		durationMinutes || undefined,
		appointment?.id
	)

	const serviceOptions = useMemo(() => {
		const options = services
			.filter(item => item.isActive && item.isBookable)
			.map(item => ({
				value: item.id,
				label: `${item.name} — ${item.durationMinutes} мин.`
			}))

		if (
			appointment &&
			!options.some(option => option.value === appointment.serviceId)
		) {
			options.push({
				value: appointment.serviceId,
				label: appointment.serviceNameSnapshot
			})
		}

		return options
	}, [appointment, services])

	const staffOptions = useMemo(() => {
		const options = staff
			.filter(item => item.isActive)
			.map(item => ({ value: item.id, label: item.name }))

		if (
			appointment &&
			serviceId === appointment.serviceId &&
			!options.some(option => option.value === appointment.staffId)
		) {
			options.push({
				value: appointment.staffId,
				label: appointment.staffNameSnapshot
			})
		}

		return options
	}, [appointment, serviceId, staff])

	const dateOptions = useMemo(() => {
		const options = availableDates
			.filter(item => item.available)
			.map(item => ({ value: item.date, label: formatDateOption(item.date) }))
		const appointmentDate = dateInputValue(appointment?.startAt)

		if (
			appointmentDate &&
			serviceId === appointment?.serviceId &&
			staffId === appointment.staffId &&
			!options.some(option => option.value === appointmentDate)
		) {
			options.push({
				value: appointmentDate,
				label: formatDateOption(appointmentDate)
			})
		}

		return options
	}, [appointment, availableDates, serviceId, staffId])

	const slotOptions = useMemo(() => {
		const slots: AvailableSlot[] = [...availableSlots]
		const hasCurrentAppointmentSlot =
			appointment &&
			serviceId === appointment.serviceId &&
			staffId === appointment.staffId &&
			startDate === dateInputValue(appointment.startAt) &&
			durationMinutes === appointment.durationMinutesSnapshot

		if (
			hasCurrentAppointmentSlot &&
			!slots.some(slot => slot.startAt === appointment.startAt)
		) {
			slots.push({
				startAt: appointment.startAt,
				endAt: appointment.endAt,
				availableStaff: []
			})
		}

		return slots
			.sort((a, b) => a.startAt.localeCompare(b.startAt))
			.map(slot => ({
				value: slot.startAt,
				label: formatTimeOption(slot.startAt)
			}))
	}, [
		appointment,
		availableSlots,
		durationMinutes,
		serviceId,
		staffId,
		startDate
	])

	const disabled = !isEditing || isSaving
	const noAvailableDates =
		serviceId > 0 &&
		staffId > 0 &&
		!isLoadingDates &&
		!isDatesError &&
		dateOptions.length === 0
	const noAvailableSlots =
		Boolean(startDate) &&
		!isLoadingSlots &&
		!isSlotsError &&
		slotOptions.length === 0

	return (
		<Form layout='vertical' component={false}>
			<form
				id={formId}
				onSubmit={handleSubmit(onSubmit)}
				className='appointment-admin-form grid grid-cols-1 gap-x-4 sm:grid-cols-2'
			>
				<Form.Item
					label='Имя'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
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
								disabled={disabled}
								className={inputClass}
							/>
						)}
					/>
				</Form.Item>
				<Form.Item
					label='Телефон'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
					validateStatus={errors.phone ? 'error' : undefined}
					help={errors.phone?.message}
					className={formItemClass}
				>
					<Controller
						control={control}
						name='phone'
						render={({ field }) => (
							<Input
								{...field}
								size='large'
								disabled={disabled}
								className={inputClass}
							/>
						)}
					/>
				</Form.Item>
				<Form.Item
					label='Email'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
					validateStatus={errors.guestEmail ? 'error' : undefined}
					help={errors.guestEmail?.message}
					className={formItemClass}
				>
					<Controller
						control={control}
						name='guestEmail'
						render={({ field }) => (
							<Input
								{...field}
								size='large'
								disabled={disabled}
								className={inputClass}
							/>
						)}
					/>
				</Form.Item>
				<Form.Item
					label='Услуга'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
					validateStatus={errors.serviceId ? 'error' : undefined}
					help={errors.serviceId?.message}
					className={formItemClass}
				>
					<Controller
						control={control}
						name='serviceId'
						render={({ field }) => (
							<Select
								ref={field.ref}
								value={field.value || undefined}
								onChange={value => {
									field.onChange(value)
									setValue('staffId', 0, { shouldValidate: true })
									setValue('startDate', '', { shouldValidate: true })
									setValue('startTime', '', { shouldValidate: true })
									const selectedService = services.find(
										item => item.id === value
									)
									if (selectedService) {
										setValue(
											'durationMinutes',
											selectedService.durationMinutes,
											{ shouldValidate: true }
										)
										setValue('price', selectedService.price, {
											shouldValidate: true
										})
									}
								}}
								onBlur={field.onBlur}
								options={serviceOptions}
								placeholder='Выберите услугу'
								disabled={disabled}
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
					label='Мастер'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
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
								value={field.value || undefined}
								onChange={value => {
									field.onChange(value)
									setValue('startDate', '', { shouldValidate: true })
									setValue('startTime', '', { shouldValidate: true })
								}}
								onBlur={field.onBlur}
								options={staffOptions}
								placeholder='Выберите мастера'
								loading={isStaffLoading}
								disabled={disabled || !serviceId || isStaffLoading}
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
					label='Дата начала'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
					validateStatus={
						errors.startDate || isDatesError ? 'error' : undefined
					}
					help={
						errors.startDate?.message ??
						(isDatesError
							? 'Не удалось загрузить доступные даты'
							: noAvailableDates
								? 'Нет свободных дат для выбранного мастера'
								: undefined)
					}
					className={formItemClass}
				>
					<Controller
						control={control}
						name='startDate'
						render={({ field }) => (
							<Select
								ref={field.ref}
								value={field.value || undefined}
								onChange={value => {
									field.onChange(value)
									setValue('startTime', '', { shouldValidate: true })
								}}
								onBlur={field.onBlur}
								options={dateOptions}
								placeholder='Выберите свободную дату'
								loading={isLoadingDates}
								disabled={disabled || !serviceId || !staffId || isLoadingDates}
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
					label='Свободное время'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
					validateStatus={
						errors.startTime || isSlotsError ? 'error' : undefined
					}
					help={
						errors.startTime?.message ??
						(isSlotsError
							? 'Не удалось загрузить свободное время'
							: noAvailableSlots
								? 'На эту дату нет свободного времени'
								: undefined)
					}
					className={formItemClass}
				>
					<Controller
						control={control}
						name='startTime'
						render={({ field }) => (
							<Select
								ref={field.ref}
								value={field.value || undefined}
								onChange={field.onChange}
								onBlur={field.onBlur}
								options={slotOptions}
								placeholder='Выберите время'
								loading={isLoadingSlots}
								disabled={
									disabled ||
									!serviceId ||
									!staffId ||
									!startDate ||
									isLoadingSlots
								}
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
					label='Длительность, минут'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
					validateStatus={errors.durationMinutes ? 'error' : undefined}
					help={errors.durationMinutes?.message}
					className={formItemClass}
				>
					<Controller
						control={control}
						name='durationMinutes'
						render={({ field }) => (
							<InputNumber
								{...field}
								min={1}
								max={1440}
								size='large'
								className={`appointment-field-number w-full ${inputClass}`}
								disabled={disabled}
								onChange={value => {
									field.onChange(value ?? 0)
									setValue('startTime', '', { shouldValidate: true })
								}}
							/>
						)}
					/>
				</Form.Item>
				<Form.Item
					label='Цена, ₽'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
					validateStatus={errors.price ? 'error' : undefined}
					help={errors.price?.message}
					className={formItemClass}
				>
					<Controller
						control={control}
						name='price'
						render={({ field }) => (
							<InputNumber
								{...field}
								min={0}
								size='large'
								className={`appointment-field-number w-full ${inputClass}`}
								disabled={disabled}
							/>
						)}
					/>
				</Form.Item>
				<Form.Item
					label='Статус'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
					validateStatus={errors.status ? 'error' : undefined}
					help={errors.status?.message}
					className={formItemClass}
				>
					<Controller
						control={control}
						name='status'
						render={({ field }) => (
							<Select
								ref={field.ref}
								value={field.value}
								onChange={field.onChange}
								onBlur={field.onBlur}
								options={appointmentStatusOptions}
								disabled={disabled}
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
					label='Комментарий'
					labelCol={{ span: 24 }}
					wrapperCol={{ span: 24 }}
					validateStatus={errors.comment ? 'error' : undefined}
					help={errors.comment?.message}
					className={`${formItemClass} sm:col-span-2`}
				>
					<Controller
						control={control}
						name='comment'
						render={({ field }) => (
							<Input.TextArea
								{...field}
								rows={3}
								disabled={disabled}
								className='!border-line !bg-dark !px-4 !py-3 !text-[18px] !text-copy'
							/>
						)}
					/>
				</Form.Item>
			</form>
		</Form>
	)
}
