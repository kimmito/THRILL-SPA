import clsx from 'clsx'
import { FaBusinessTime, FaCalendarAlt, FaUsers } from 'react-icons/fa'
import { GrSchedules } from 'react-icons/gr'
import { MdOutlineFeedback } from 'react-icons/md'
import { NavLink } from 'react-router'

const menuItems = [
	{ to: '/admin/schedule', label: 'Расписание', icon: GrSchedules },
	{ to: '/admin/staff', label: 'Сотрудники', icon: FaUsers },
	{ to: '/admin/services', label: 'Услуги', icon: FaBusinessTime },
	{
		to: '/admin/reviews',
		label: 'Отзывы',
		icon: MdOutlineFeedback
	},
	{ to: '/admin/appointments', label: 'Записи', icon: FaCalendarAlt }
]
export const AdminMenu = ({ collapsed }: { collapsed: boolean }) => {
	return (
		<nav>
			<ul className='flex gap-2 overflow-x-auto pb-1 lg:block lg:overflow-visible lg:pb-0'>
				{menuItems.map(({ to, label, icon: Icon }) => (
					<li key={to} className='shrink-0 lg:mb-2'>
						<NavLink
							className={({ isActive }) =>
								clsx(
									'group relative flex min-h-12 items-center rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200',
									collapsed ? 'justify-center' : 'gap-2 lg:gap-3',
									isActive
										? 'border-[#786a99] bg-[#0e0c15] text-[#ffe476] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]'
										: 'border-transparent text-[#cccccc] hover:border-[#786a99] hover:bg-[#211b33] hover:text-[#e8e8e8]'
								)
							}
							to={to}
							title={collapsed ? label : undefined}
							aria-label={collapsed ? label : undefined}
						>
							{({ isActive }) => (
								<>
									<span
										className={clsx(
											'absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full transition-all duration-200',
											isActive
												? 'bg-[#ffe476] opacity-100'
												: 'bg-[#786a99] opacity-0 group-hover:opacity-60'
										)}
									/>

									<Icon
										className={clsx(
											'h-5 w-5 shrink-0 transition-colors',
											isActive
												? 'text-[#ffe476]'
												: 'text-[#786a99] group-hover:text-[#e8e8e8]'
										)}
									/>

									{!collapsed && (
										<span className='whitespace-nowrap uppercase tracking-wide'>
											{label}
										</span>
									)}
								</>
							)}
						</NavLink>
					</li>
				))}
			</ul>
		</nav>
	)
}
