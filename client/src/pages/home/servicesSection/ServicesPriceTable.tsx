import { Loader } from '@/components/ui/Loader'
import { AppButton } from '@/components/ui/appButton/AppButton'

import type { Service } from '@/types/service.type'

import { useServicesByCategoryId } from './hooks/useService'
import { useBooking } from '@/features/booking/context/useBooking'

type ServicesPriceTableProps = {
	ref: React.RefObject<HTMLDivElement | null>
	categoryId: number | null
}
export const ServicesPriceTable = ({
	ref,
	categoryId
}: ServicesPriceTableProps) => {
	const { openBooking } = useBooking()
	const {
		services,
		isLoading
	}: { services: Service[] | null; isLoading: boolean } =
		useServicesByCategoryId(categoryId ?? 0)
	return (
		<div id='services-price' ref={ref} className='mt-20 max-md:mt-8'>
			{isLoading ? (
				<Loader />
			) : services?.length === 0 ? (
				<p className='my-40 text-center text-4xl text-head max-md:my-16 max-md:text-2xl'>
					Услуги не найдены
				</p>
			) : null}
			<table className='mb-10 ml-10 w-1/2 border-collapse [&_td]:border-b [&_td]:border-line/35 [&_td]:py-4 [&_td:last-child]:pl-40 [&_td:last-child]:text-center [&_tr:last-child_td]:border-b-0 max-md:mb-6 max-md:ml-0 max-md:w-full max-md:[&_td]:py-3 max-md:[&_td:last-child]:pl-2'>
				<tbody>
					{services?.map(service => (
						<tr key={service.id}>
							<td className='max-w-100 text-2xl max-md:text-lg'>{service.name}</td>
							<td className='text-center text-[32px] font-bold max-md:text-xl'>
								{service.price} ₽
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<div className='ml-10 flex w-1/2 flex-row gap-3 *:flex *:px-20 *:py-6 *:text-2xl max-md:ml-0 max-md:w-full max-md:flex-col max-md:gap-2 max-md:*:justify-center max-md:*:px-4 max-md:*:py-4 max-md:*:text-lg'>
				<AppButton
					className='flex-2 hover:bg-transparent hover:text-accent! hover:border-accent'
					appVariant='primary'
					onClick={() => openBooking()}
				>
					Онлайн-запись
				</AppButton>
				<AppButton
					className='flex-1'
					appVariant='outline'
					onClick={() => (window.location.hash = '#portfolio')}
				>
					Портфолио
				</AppButton>
			</div>
		</div>
	)
}
