const AboutSection = () => {
	return (
		<section
			className='mt-10 flex flex-row items-center justify-center max-md:relative max-md:mt-6 max-md:flex-col'
			id='about'
		>
			<div className="relative flex h-270 flex-1 overflow-hidden before:absolute before:inset-0 before:bg-[url('/src/assets/images/brush.png')] before:bg-cover before:bg-center before:opacity-70 before:mix-blend-color-dodge before:content-[''] max-md:pointer-events-none max-md:absolute max-md:inset-0 max-md:h-full max-md:w-full max-md:opacity-25">
				<div className='relative z-10 flex flex-row select-none max-md:absolute max-md:inset-0 max-md:flex-col max-md:items-center max-md:justify-around max-md:overflow-hidden max-md:opacity-40'>
					<p className='font-title text-[190px] -rotate-90 text-[#17101f] uppercase max-md:my-0 max-md:mx-0 max-md:rotate-0 max-md:text-[40px]'>
						safety
					</p>
					<p className='font-title text-[150px] -rotate-90 -ml-185 text-[#17101f] uppercase max-md:my-0 max-md:ml-0 max-md:rotate-0 max-md:text-[40px]'>
						freedom
					</p>
					<p className='font-title text-[145px] -rotate-90 -ml-200 text-[#17101f] uppercase max-md:my-0 max-md:ml-0 max-md:rotate-0 max-md:text-[40px]'>
						creative
					</p>
					<p className='font-title text-[150px] -rotate-90 -mx-200 text-[#17101f] uppercase max-md:my-0 max-md:mx-0 max-md:rotate-0 max-md:text-[40px]'>
						comfort
					</p>
				</div>
			</div>

			<div className='flex h-195 flex-1 bg-panel max-md:relative max-md:z-10 max-md:h-auto max-md:w-full max-md:flex-none max-md:bg-panel/90'>
				<div className='ml-20 mt-20 max-w-5/6 max-md:mx-0 max-md:my-0 max-md:max-w-none max-md:px-6 max-md:py-10'>
					<h2 className='mb-16 text-[64px] font-bold uppercase text-head max-md:mb-5 max-md:text-4xl'>
						о нас
					</h2>
					<div className="[&>p]: text-title max-w-md [&>p]:mb-6 [&>p]:text-2xl [&>p]:text-copy max-md:max-w-none max-md:[&>p]:mb-4 max-md:[&>p]:text-lg">
						<p>
							Наш главный принцип — честность. Честный сервис, честный прайс и
							атмосфера, в которой можно быть самим собой. Хочешь нюд или
							кислотный неон? Твои правила.
						</p>
						<p>
							Полный контроль за безопасностью клиента. Трехступенчатая
							стерилизация инструментов и одноразовые расходники.
						</p>
						<p>
							Без понтов. Без осуждения. Без риска. Только честный сервис,
							крутой креатив и мастера, которые любят свое дело.
						</p>
					</div>
				</div>
			</div>
		</section>
	)
}

export default AboutSection
