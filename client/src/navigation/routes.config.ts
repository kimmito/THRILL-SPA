import { type ComponentType, createElement } from 'react'
import { Navigate } from 'react-router'

import type { UserRole } from '@/types/user.types'

import { AdminPlaceholderPage } from '@/features/admin/components/AdminPlaceholderPage'
import { AppointmentsPage } from '@/features/admin/components/sections/appointments/AppointmentsPage'
import { CategoriesPage } from '@/features/admin/components/sections/categories/CategoriesPage'
import { ReviewsPage } from '@/features/admin/components/sections/reviews/ReviewsPage'
import { SchedulePage } from '@/features/admin/components/sections/schedule/SchedulePage'
import { ServicesPage } from '@/features/admin/components/sections/services/ServicesPage'
import { StaffPage } from '@/features/admin/components/sections/staff/StaffPage'
import { AdminPanel } from '@/pages/admin-panel/AdminPanel'
import { Login } from '@/pages/auth/Login'
import { Register } from '@/pages/auth/Register'
import Cart from '@/pages/cart/Cart'
import { Forbidden } from '@/pages/forbidden/Forbidden'
import Home from '@/pages/home/Home'
import Profile from '@/pages/profile/Profile'
import Shop from '@/pages/shop/Shop'
import { ShopItemPage } from '@/pages/shop/catalogSection/shop-item/ShopItemPage'

export interface IRoute {
	path: string
	title: string
	component: ComponentType
	layout?: boolean
	protected?: boolean
	guestOnly?: boolean
	roles?: UserRole[]
	children?: IRoute[]
	index?: boolean
}

const AdminIndexRedirect: ComponentType = () =>
	createElement(Navigate, { to: 'schedule', replace: true })

const adminPlaceholder =
	(title: string): ComponentType =>
	() =>
		createElement(AdminPlaceholderPage, { title })

export const appRoutes: IRoute[] = [
	{
		path: '/',
		title: 'Главная',
		component: Home
	},
	{
		path: '/profile',
		title: 'Профиль',
		component: Profile,
		protected: true
	},
	{
		path: '/auth/login',
		title: 'Вход',
		component: Login,
		layout: false,
		guestOnly: true
	},
	{
		path: '/auth/register',
		title: 'Регистрация',
		component: Register,
		layout: false,
		guestOnly: true
	},
	{
		path: '/shop',
		title: 'Магазин',
		component: Shop
	},
	{ path: '/shop/:slug', title: 'Товар', component: ShopItemPage },

	{ path: '/cart', title: 'Корзина', component: Cart, protected: true },
	{ path: '/forbidden', title: 'Доступ запрещен', component: Forbidden },

	{
		path: '/admin',
		title: 'Админ-панель',
		component: AdminPanel,
		protected: true,
		roles: ['ADMIN'],
		children: [
			{
				path: '',
				title: 'Переход к расписанию',
				component: AdminIndexRedirect,
				index: true
			},
			{
				path: 'schedule',
				title: 'Расписание',
				component: SchedulePage
			},
			{
				path: 'schedule/time-off',
				title: 'Отпуска',
				component: adminPlaceholder('Отпуска')
			},
			{
				path: 'schedule/breaks',
				title: 'Перерывы',
				component: adminPlaceholder('Перерывы')
			},
			{
				path: 'schedule/closures',
				title: 'Закрытия',
				component: adminPlaceholder('Закрытия')
			},
			{
				path: 'schedule/availability',
				title: 'Доступность',
				component: adminPlaceholder('Доступность')
			},
			{
				path: 'staff',
				title: 'Сотрудники',
				component: StaffPage
			},
			{
				path: 'services',
				title: 'Услуги',
				component: ServicesPage
			},
			{
				path: 'reviews',
				title: 'Отзывы',
				component: ReviewsPage
			},
			{
				path: 'appointments',
				title: 'Записи',
				component: AppointmentsPage
			},
			{
				path: 'portfolio',
				title: 'Портфолио',
				component: adminPlaceholder('Портфолио')
			},
			{
				path: 'offers',
				title: 'Акции',
				component: adminPlaceholder('Акции')
			},
			{
				path: 'service-categories',
				title: 'Категории услуг',
				component: CategoriesPage
			},
			{
				path: 'shop',
				title: 'Магазин',
				component: adminPlaceholder('Магазин')
			},
			{
				path: 'shop/products',
				title: 'Товары',
				component: adminPlaceholder('Товары')
			},
			{
				path: 'shop/categories',
				title: 'Категории товаров',
				component: adminPlaceholder('Категории товаров')
			},
			{
				path: 'posts',
				title: 'Публикации',
				component: adminPlaceholder('Публикации')
			}
		]
	}
]
