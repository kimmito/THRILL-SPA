import { Modal } from 'antd'
import type { PropsWithChildren } from 'react'

interface SettingsModalProps {
	open: boolean
	onCancel: () => void
}

export const SettingsModal = ({
	open,
	onCancel,
	children
}: PropsWithChildren<SettingsModalProps>) => {
	return (
		<Modal
			title={null}
			open={open}
			onCancel={onCancel}
			footer={
				<button
					type='button'
					onClick={onCancel}
					className='cursor-pointer !h-10 !border-[#786a99] !bg-[#0e0c15] !px-5 !text-[#e8e8e8] hover:!border-[#ffe476] hover:!text-[#ffe476]'
				>
					Закрыть
				</button>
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
