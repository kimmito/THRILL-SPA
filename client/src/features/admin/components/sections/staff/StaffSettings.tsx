import type { Staff } from '@/types/staff.type'

interface StaffSettingProps {
	staff: Staff
}

export const StaffSettings = ({ staff }: StaffSettingProps) => {
	return (
		<div className='space-y-6'>
			<div className='border-b border-[#786a99]/60 pb-5 pr-8'>
				<p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#a99bc9]'>
					Сотрудник
				</p>
				<h2 className='mt-2 text-2xl font-semibold text-[#f4f0ff] sm:text-3xl'>
					{staff.name}
				</h2>
			</div>

			<dl className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Должность
					</dt>
					<dd className='mt-1 text-sm text-[#e8e8e8]'>{staff.role}</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Аватар
					</dt>
					<dd className='mt-1 text-lg font-semibold text-[#ffe476]'>
						{staff.photoPath}
					</dd>
				</div>
				<div className='border border-[#786a99]/50 bg-[#0e0c15]/70 p-4'>
					<dt className='text-xs uppercase tracking-wide text-[#a99bc9]'>
						Статус
					</dt>
					<dd className='mt-1 font-mono text-sm text-[#e8e8e8]'>
						{staff.isActive ? 'Активен' : 'Неактивен'}
					</dd>
				</div>
			</dl>
		</div>
	)
}
