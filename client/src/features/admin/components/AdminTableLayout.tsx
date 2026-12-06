import type { PropsWithChildren, ReactNode } from 'react'

interface AdminTableLayoutProps {
	title: string
	action?: ReactNode
	toolbar?: ReactNode
}

export const AdminTableLayout = ({
	title,
	action,
	toolbar,
	children
}: PropsWithChildren<AdminTableLayoutProps>) => (
	<section className='min-w-0'>
		<header className='mb-5 flex flex-wrap items-center justify-between gap-4'>
			<h1 className='text-2xl font-semibold text-head'>{title}</h1>
			{action}
		</header>
		{toolbar && (
			<div className='mb-4 flex flex-wrap items-center gap-3'>{toolbar}</div>
		)}
		<div className='min-w-0'>{children}</div>
	</section>
)
