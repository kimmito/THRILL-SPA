import type { Review } from '@/types/review.type'

interface ReviewSettingsProps {
	review: Review
}

export const ReviewSettings = ({ review }: ReviewSettingsProps) => (
	<div className='space-y-6'>
		<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
			<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
				Отзыв
			</p>
			<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
				{review.author}
			</h2>
		</div>

		<dl className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
			<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
				<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
					Дата
				</dt>
				<dd className='mt-1 text-sm text-[#e8e8e8]'>
					{new Date(review.date).toLocaleString('ru-RU')}
				</dd>
			</div>
			<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
				<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
					Оценка
				</dt>
				<dd className='mt-1 text-lg font-semibold text-[#ffe476]'>
					{review.stars} / 5
				</dd>
			</div>
			<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4 sm:col-span-2'>
				<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
					Текст отзыва
				</dt>
				<dd className='mt-2 whitespace-pre-wrap text-sm leading-6 text-[#e8e8e8]'>
					{review.text}
				</dd>
			</div>
			{review.imagePath && (
				<div className='sm:col-span-2'>
					<img
						src={review.imagePath}
						alt={`Фото отзыва: ${review.author}`}
						className='max-h-80 w-full rounded-lg border border-[#786a99]/50 object-contain'
					/>
				</div>
			)}
		</dl>
	</div>
)
