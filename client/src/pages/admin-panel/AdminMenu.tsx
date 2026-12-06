import clsx from 'clsx'
import {
	FaBoxOpen,
	FaBriefcase,
	FaBusinessTime,
	FaCalendarAlt,
	FaCalendarTimes,
	FaCoffee,
	FaImages,
	FaListAlt,
	FaStore,
	FaTags,
	FaUmbrellaBeach,
	FaUsers
} from 'react-icons/fa'
import { GrSchedules } from 'react-icons/gr'
import { MdOutlineFeedback } from 'react-icons/md'
import { NavLink } from 'react-router'

const menuSections = [
	{
		title: 'Расписание и записи',
		items: [
			{
				to: '/admin/schedule',
				label: 'График работы',
				icon: GrSchedules,
				end: true
			},
			// {
			// 	to: '/admin/schedule/time-off',
			// 	label: 'Отпуска',
			// 	icon: FaUmbrellaBeach,
			// 	nested: true
			// },
			// {
			// 	to: '/admin/schedule/breaks',
			// 	label: 'Перерывы',
			// 	icon: FaCoffee,
			// 	nested: true
			// },
			// {
			// 	to: '/admin/schedule/closures',
			// 	label: 'Закрытия',
			// 	icon: FaCalendarTimes,
			// 	nested: true
			// },
			{
				to: '/admin/appointments',
				label: 'Записи',
				icon: FaCalendarAlt
			}
		]
	},
	{
		title: 'Команда и услуги',
		items: [
			{ to: '/admin/staff', label: 'Сотрудники', icon: FaUsers },
			{ to: '/admin/services', label: 'Услуги', icon: FaBusinessTime },
			{
				to: '/admin/service-categories',
				label: 'Категории услуг',
				icon: FaListAlt
			}
		]
	},
	{
		title: 'Контент и магазин',
		items: [
			{
				to: '/admin/reviews',
				label: 'Отзывы',
				icon: MdOutlineFeedback
			},
			// { to: '/admin/portfolio', label: 'Портфолио', icon: FaImages },
			// { to: '/admin/offers', label: 'Акции', icon: FaTags },
			// { to: '/admin/shop', label: 'Магазин', icon: FaStore, end: true },
			// {
			// 	to: '/admin/shop/products',
			// 	label: 'Товары',
			// 	icon: FaBoxOpen,
			// 	nested: true
			// },
			// {
			// 	to: '/admin/shop/categories',
			// 	label: 'Категории товаров',
			// 	icon: FaBriefcase,
			// 	nested: true
			// }
		]
	}
]

export const AdminMenu = ({ collapsed }: { collapsed: boolean }) => (
	<nav aria-label='Разделы админ-панели'>
		<ul className='flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-5 lg:overflow-visible lg:pb-0'>
			{menuSections.map(section => (
				<li key={section.title} className='shrink-0 lg:shrink'>
					<p className='mb-2 hidden px-3 text-xs font-semibold uppercase tracking-wider text-[#a99bc9] lg:block'>
						{section.title}
					</p>
					<ul className='flex gap-2 lg:block'>
						{section.items.map(({ to, label, icon: Icon, end, nested }) => (
							<li
								key={to}
								className={clsx(
									'shrink-0 lg:mb-1',
									nested && !collapsed && 'lg:ml-3'
								)}
							>
								<NavLink
									to={to}
									end={end}
									className={({ isActive }) =>
										clsx(
											'group relative flex min-h-12 items-center border px-3 py-2 text-sm font-medium transition-all duration-200',
											collapsed ? 'justify-center' : 'gap-2 lg:gap-3',
											isActive
												? 'border-[#786a99] bg-[#0e0c15] text-[#ffe476] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]'
												: 'border-transparent text-[#cccccc] hover:border-[#786a99] hover:bg-[#211b33] hover:text-[#e8e8e8]'
										)
									}
									title={collapsed ? label : undefined}
									aria-label={collapsed ? label : undefined}
								>
									{({ isActive }) => (
										<>
											<span
												className={clsx(
													'absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 transition-all duration-200',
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
				</li>
			))}
		</ul>
	</nav>
)
