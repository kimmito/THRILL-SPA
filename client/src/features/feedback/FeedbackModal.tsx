import { useState } from 'react'

import { AppButton } from '@/components/ui/appButton/AppButton'
import { AppModal } from '@/components/ui/appModal/AppModal'

import { FeedbackForm } from './FeedbackForm'

type FeedbackModalProps = {
	open: boolean
	onClose: () => void
}

export const FeedbackModal = ({ open, onClose }: FeedbackModalProps) => {
	const [isClosing, setIsClosing] = useState(false)
	const onSuccess = () => {
		setIsClosing(true)
		setTimeout(() => {
			setIsClosing(false)
			onClose()
		}, 3000)
	}
	return (
		<AppModal
			open={open}
			onCancel={onClose}
			className='feedback-modal relative'
		>
			{isClosing ? (
				<div className='relative m-auto flex h-full max-w-3/4 flex-col items-center justify-center text-center leading-none max-md:max-w-none'>
					<p className='mb-5 text-5xl max-md:text-3xl'>Спасибо за заявку!</p>
					<p className='text-2xl max-md:text-lg'>
						Мы свяжемся с вами в ближайшее время.
					</p>
					<AppButton onClick={() => {
						onClose()
					}}
						appVariant='outline'
						className='mt-15 text-xl! max-md:mt-8 max-md:text-base!'
					>
						Закрыть форму
					</AppButton>
				</div>
			) : (
				<div className=''>
					<h2 className='mb-1 text-center font-title text-[64px] leading-none uppercase max-md:text-4xl'>
						Thrill
					</h2>
					<p className='m-auto mb-20 max-w-2/3 text-center text-[32px] leading-none max-md:mb-8 max-md:max-w-none max-md:text-xl'>
						Заполните форму и мы свяжемся с вами
					</p>
					<FeedbackForm onSuccess={onSuccess} />
				</div>
			)}
		</AppModal>
	)
}
