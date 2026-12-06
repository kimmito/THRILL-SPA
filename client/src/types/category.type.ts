import type { Service } from './service.type'

export type Category = {
	id: number
	name: string
	slug: string
	sortOrder?: number
	services?: Service[]
}

export type AdminCategory = Pick<Category, 'id' | 'name' | 'slug'> & {
	sortOrder: number
}
