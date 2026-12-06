export type Staff = {
	id: number
	name: string
	photoPath: string
	role: string
	isActive: boolean
	rating: number | null
	reviewCount: number
	reviews: StaffReview[]
}

export type AdminStaff = Pick<
	Staff,
	'id' | 'name' | 'photoPath' | 'role' | 'isActive'
> & {
	sortOrder: number
	services: Array<{ id: number; name: string }>
}

export type StaffReview = {
	id: number
	stars: number
	date: string
	author: string
	text: string
	imagePath: string | null
}
