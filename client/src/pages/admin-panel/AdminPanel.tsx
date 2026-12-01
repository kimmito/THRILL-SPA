import { useState } from 'react'
import { IoChevronBack } from 'react-icons/io5'
import { Outlet } from 'react-router'

import { AdminMenu } from './AdminMenu'

export const AdminPanel = () => {
	const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

	return (
		<div className='mt-20 min-h-[calc(100dvh-6rem)] w-full px-3 pb-4 sm:px-5 lg:px-8'>
			<div className='flex min-h-[calc(100dvh-6rem)] items-stretch gap-3 lg:gap-6'>
				<aside
					className={`shrink-0 rounded-2xl border border-[#786a99] bg-[#191526] p-3 shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-[width] duration-300 lg:p-4 ${
						isSidebarCollapsed
							? 'w-full lg:w-[76px]'
							: 'w-full lg:w-60'
					}`}
				>
					<div
						className={`mb-4 flex items-center lg:mb-8 ${
							isSidebarCollapsed ? 'justify-center' : 'justify-between gap-3'
						}`}
					>
						{!isSidebarCollapsed && (
							<h1 className='text-copy text-lg font-bold uppercase tracking-wide'>
								Админ-панель
							</h1>
						)}
						<button
							type='button'
							aria-label={
								isSidebarCollapsed
									? 'Развернуть боковое меню'
									: 'Свернуть боковое меню'
							}
							aria-expanded={!isSidebarCollapsed}
							title={
								isSidebarCollapsed
									? 'Развернуть боковое меню'
									: 'Свернуть боковое меню'
							}
							onClick={() => setIsSidebarCollapsed(value => !value)}
							className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#786a99] bg-[#0e0c15] text-[#cccccc] transition-colors hover:border-[#ffe476] hover:text-[#ffe476] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe476]'
						>
							<IoChevronBack
								className={`h-5 w-5 transition-transform duration-300 ${
									isSidebarCollapsed ? 'rotate-180' : ''
								}`}
							/>
						</button>
					</div>
					<AdminMenu collapsed={isSidebarCollapsed} />
				</aside>
				<main className='min-h-[calc(100dvh-16rem)] min-w-0 flex-1 rounded-2xl border border-[#786a99] bg-[#191526]/70 px-4 py-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)] sm:px-6 lg:min-h-[calc(100dvh-6rem)] lg:px-8'>
					<Outlet />
				</main>
			</div>
		</div>
	)
}
