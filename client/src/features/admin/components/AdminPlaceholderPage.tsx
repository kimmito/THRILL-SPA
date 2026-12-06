import { AdminTableLayout } from './AdminTableLayout'

interface AdminPlaceholderPageProps {
	title: string
}

export const AdminPlaceholderPage = ({ title }: AdminPlaceholderPageProps) => (
	<AdminTableLayout title={title}>
		<div className='flex min-h-64 items-center justify-center border border-dashed border-[#786a99] bg-[#0e0c15]/50 px-6 text-center'>
			<p className='text-lg font-medium uppercase tracking-wide text-[#a99bc9]'>
				Раздел в разработке
			</p>
		</div>
	</AdminTableLayout>
)
