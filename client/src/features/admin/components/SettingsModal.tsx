import { Modal, Popconfirm } from 'antd'
import { type PropsWithChildren, useEffect } from 'react'

import { AppButton } from '@/components/ui/appButton/AppButton'

interface SettingsModalProps {
	open: boolean
	onCancel: () => void
	onEdit?: () => void
	onCancelEdit?: () => void
	onDelete?: () => void
	isEditing?: boolean
	isCreating?: boolean
	isSaving?: boolean
	editFormId?: string
	deleteTitle?: string
	deleteDescription?: string
	deleteButtonText?: string
	deleteConfirmText?: string
}

export const SettingsModal = ({
	open,
	onCancel,
	onEdit,
	onCancelEdit,
	onDelete,
	isEditing = false,
	isCreating = false,
	isSaving = false,
	editFormId,
	deleteTitle = 'Удаление расписания',
	deleteDescription = 'Вы уверены, что хотите удалить это расписание?',
	deleteButtonText = 'Удалить',
	deleteConfirmText = 'Удалить',
	children
}: PropsWithChildren<SettingsModalProps>) => {
	useEffect(() => {
		if (!open) return

		const scrollY = window.scrollY
		const bodyStyles = {
			position: document.body.style.position,
			top: document.body.style.top,
			width: document.body.style.width,
			overflow: document.body.style.overflow
		}
		const htmlOverflow = document.documentElement.style.overflow

		document.body.style.position = 'fixed'
		document.body.style.top = `-${scrollY}px`
		document.body.style.width = '100%'
		document.body.style.overflow = 'hidden'
		document.documentElement.style.overflow = 'hidden'

		return () => {
			document.body.style.position = bodyStyles.position
			document.body.style.top = bodyStyles.top
			document.body.style.width = bodyStyles.width
			document.body.style.overflow = bodyStyles.overflow
			document.documentElement.style.overflow = htmlOverflow
			window.scrollTo(0, scrollY)
		}
	}, [open])

	return (
		<Modal
			title={null}
			open={open}
			onCancel={onCancel}
			closable={!isSaving}
			keyboard={!isSaving}
			maskClosable={!isSaving}
			footer={
				<div className='flex items-center justify-between gap-3'>
					<div>
						{!isEditing && !isCreating && onDelete && (
							<Popconfirm
								title={deleteTitle}
								description={deleteDescription}
								onConfirm={onDelete}
								okText={deleteConfirmText}
								cancelText='Отмена'
								okButtonProps={{
									danger: true,
									loading: isSaving,
									className:
										'!border-red-500 !bg-red-500 !text-white hover:!border-red-600 hover:!bg-red-600 ml-2 p-2'
								}}
								cancelButtonProps={{
									className:
										'!border-line !bg-dark !text-copy hover:!border-accent hover:!text-accent p-2'
								}}
								color='#191526'
								styles={{
									container: {
										border: '1px solid #786a99',
										borderRadius: 8,
										boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)',
										padding: 15
									},
									title: { color: '#e8e8e8', fontWeight: 600, marginLeft: 5 },
									content: { color: '#cccccc', marginBottom: 5 }
								}}
							>
								<AppButton
									appVariant='link'
									disabled={isSaving}
									className='!text-red-500 hover:!text-red-400'
								>
									{deleteButtonText}
								</AppButton>
							</Popconfirm>
						)}
					</div>
					<div className='flex justify-end gap-3'>
						{isCreating ? (
							<>
								<AppButton
									appVariant='primary'
									htmlType='submit'
									form={editFormId}
									disabled={isSaving}
									className='h-10'
								>
									{isSaving ? 'Создание...' : 'Создать'}
								</AppButton>
								<button
									type='button'
									onClick={onCancel}
									disabled={isSaving}
									className='!h-10 cursor-pointer border border-[#786a99] !bg-[#0e0c15] !px-5 !text-[#e8e8e8] hover:!border-[#ffe476] hover:!text-[#ffe476] disabled:cursor-not-allowed disabled:opacity-50'
								>
									Отмена
								</button>
							</>
						) : isEditing ? (
							<>
								<AppButton
									appVariant='primary'
									htmlType='submit'
									form={editFormId}
									disabled={isSaving}
									className='h-10'
								>
									{isSaving ? 'Сохранение...' : 'Сохранить'}
								</AppButton>
								<button
									type='button'
									onClick={onCancelEdit}
									disabled={isSaving}
									className='!h-10 cursor-pointer border border-[#786a99] !bg-[#0e0c15] !px-5 !text-[#e8e8e8] hover:!border-[#ffe476] hover:!text-[#ffe476] disabled:cursor-not-allowed disabled:opacity-50'
								>
									Отменить изменения
								</button>
							</>
						) : (
							<>
								{onEdit && (
									<button
										type='button'
										onClick={onEdit}
										className='!h-10 cursor-pointer border border-[#786a99] !bg-[#0e0c15] !px-5 !text-[#e8e8e8] hover:!border-[#ffe476] hover:!text-[#ffe476]'
									>
										Изменить
									</button>
								)}
								<button
									type='button'
									onClick={onCancel}
									className='!h-10 cursor-pointer border border-[#786a99] !bg-[#0e0c15] !px-5 !text-[#e8e8e8] hover:!border-[#ffe476] hover:!text-[#ffe476]'
								>
									Закрыть
								</button>
							</>
						)}
					</div>
				</div>
			}
			centered
			width='min(760px, calc(100vw - 24px))'
			styles={{
				container: {
					background: '#191526',
					border: '1px solid #786a99',
					borderRadius: 16,
					boxShadow: '0 20px 60px rgba(0, 0, 0, 0.55)'
				},
				header: {
					marginBottom: 0,
					padding: '24px 24px 0',
					background: 'transparent'
				},
				body: {
					padding: 24,
					color: '#e8e8e8'
				},
				footer: {
					marginTop: 0,
					padding: '0 24px 24px',
					background: 'transparent'
				},
				close: {
					color: '#cccccc'
				}
			}}
		>
			{children}
		</Modal>
	)
}
