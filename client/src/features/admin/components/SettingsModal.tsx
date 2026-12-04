import { Modal } from 'antd'
import type { PropsWithChildren } from 'react'

import { AppButton } from '@/components/ui/appButton/AppButton'

interface SettingsModalProps {
	open: boolean
	onCancel: () => void
	onEdit?: () => void
	onCancelEdit?: () => void
	isEditing?: boolean
	isSaving?: boolean
	editFormId?: string
}

export const SettingsModal = ({
	open,
	onCancel,
	onEdit,
	onCancelEdit,
	isEditing = false,
	isSaving = false,
	editFormId,
	children
}: PropsWithChildren<SettingsModalProps>) => {
	return (
		<Modal
			title={null}
			open={open}
			onCancel={onCancel}
			closable={!isEditing}
			keyboard={!isEditing}
			footer={
				<div className='flex justify-end gap-3'>
					{isEditing ? (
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
