import type { Service } from '@/types/service.type'

const priceFormatter = new Intl.NumberFormat('ru-RU', {
	style: 'currency',
	currency: 'RUB',
	maximumFractionDigits: 0
})

const formatDuration = (minutes: number) => {
	const hours = Math.floor(minutes / 60)
	const remainingMinutes = minutes % 60

	if (hours === 0) return `${remainingMinutes} мин.`
	if (remainingMinutes === 0) return `${hours} ч.`
	return `${hours} ч. ${remainingMinutes} мин.`
}

const formatDate = (value: string) =>
	new Date(value).toLocaleString('ru-RU', {
		day: '2-digit',
		month: 'long',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit'
	})

interface ServicesSettingsProps {
	service: Service
	categoryNames: Map<number, string>
}

export const ServicesSettings = ({
	service,
	categoryNames
}: ServicesSettingsProps) => {
	return (
		<div className='space-y-6'>
			<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
				<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
					Услуга
				</p>
				<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
					{service.name}
				</h2>
			</div>

			<dl className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						ID услуги
					</dt>
					<dd className='mt-1 font-mono text-sm text-[#e8e8e8]'>
						{service.id}
					</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Категория
					</dt>
					<dd className='mt-1 text-sm text-[#e8e8e8]'>
						({service.categoryId}){' '}
						{categoryNames.get(service.categoryId) ?? 'Категория не найдена'}
					</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Цена
					</dt>
					<dd className='mt-1 text-lg font-semibold text-[#ffe476]'>
						{priceFormatter.format(service.price)}
					</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Длительность
					</dt>
					<dd className='mt-1 text-sm text-[#e8e8e8]'>
						{formatDuration(service.durationMinutes)}
					</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Статус
					</dt>
					<dd
						className={`mt-1 text-sm font-semibold ${
							service.isActive ? 'text-emerald-300' : 'text-rose-300'
						}`}
					>
						{service.isActive ? 'Активна' : 'Неактивна'}
					</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Запись
					</dt>
					<dd
						className={`mt-1 text-sm font-semibold ${
							service.isBookable ? 'text-[#ffe476]' : 'text-[#b8b2c5]'
						}`}
					>
						{service.isBookable ? 'Доступна' : 'Недоступна'}
					</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Slug
					</dt>
					<dd className='mt-1 break-all font-mono text-sm text-[#e8e8e8]'>
						{service.slug}
					</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Порядок сортировки
					</dt>
					<dd className='mt-1 text-sm text-[#e8e8e8]'>{service.sortOrder}</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Создана
					</dt>
					<dd className='mt-1 text-sm text-[#e8e8e8]'>
						{formatDate(service.createdAt)}
					</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Обновлена
					</dt>
					<dd className='mt-1 text-sm text-[#e8e8e8]'>
						{formatDate(service.updatedAt)}
					</dd>
				</div>
			</dl>
		</div>
	)
}
