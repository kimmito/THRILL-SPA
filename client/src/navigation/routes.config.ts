import { type ComponentType, createElement } from 'react'
import { Navigate } from 'react-router'

import type { UserRole } from '@/types/user.types'

import { AppointmentsPage } from '@/features/admin/components/sections/appointments/AppointmentsPage'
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
			}
		]
	}
]
