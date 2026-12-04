
import { Loader } from '@/components/ui/Loader'

import { StaffGrid } from './StaffGrid'
import { useStaff } from './useStaff'
import { StaffSlider } from './StaffSlider'

const StaffSection = () => {
	const { staff, isLoading } = useStaff()

	return (
		<section id='staff' className='mb-10'>
			<h2 className='mx-auto mb-10 block max-w-370 text-right text-[96px] font-bold uppercase text-head max-md:mb-6 max-md:px-4 max-md:text-4xl'>
				Наши мастера
			</h2>
			{isLoading ? (
				<Loader />
			) : staff.length > 3 ? (
				<StaffSlider staff={staff} />
			) : (
				<StaffGrid staff={staff} />
			)}
		</section>
	)
}

export default StaffSection
