export type Review = {
	id: number
	imagePath: string | null
	stars: number
	date: string
	author: string
	text: string
	staffId?: number | null
	staff?: { name: string } | null
	sortOrder?: number
	isVisible?: boolean
}
