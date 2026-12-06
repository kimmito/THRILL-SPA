import { useQuery } from '@tanstack/react-query'
import { Button, type TableColumnsType } from 'antd'
import { useState } from 'react'

import { AppButton } from '@/components/ui/appButton/AppButton'
import { CategoryService } from '@/services/category.service'
import type { AdminCategory } from '@/types/category.type'

import { AdminTableLayout } from '../../AdminTableLayout'
import { DataTable } from '../../DataTable'
import { SettingsModal } from '../../SettingsModal'

import { CategorySettings } from './CategorySettings'
import type { CategorySubmitValues } from './category.schemas'
import { useCategoryMutation } from './useCategoryMutation'

const CATEGORY_FORM_ID = 'category-settings-form'

export const CategoriesPage = () => {
	const {
		data: categories = [],
		isLoading,
		isError
	} = useQuery({
		queryKey: ['admin', 'categories'],
		queryFn: CategoryService.getAllForAdmin
	})
	const { createCategory, updateCategory, deleteCategory } =
		useCategoryMutation()
	const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
		null
	)
	const [isEditing, setIsEditing] = useState(false)
	const [isCreating, setIsCreating] = useState(false)
	const selectedCategory =
		categories.find(category => category.id === selectedCategoryId) ?? null
	const isSaving =
		createCategory.isPending ||
		updateCategory.isPending ||
		deleteCategory.isPending

	const closeEditModal = () => {
		setSelectedCategoryId(null)
		setIsEditing(false)
	}
	const closeCreateModal = () => setIsCreating(false)

	const saveCategory = (values: CategorySubmitValues) => {
		if (!selectedCategory) return
		updateCategory.mutate(
			{ categoryId: selectedCategory.id, data: values },
			{ onSuccess: closeEditModal }
		)
	}
	const addCategory = (values: CategorySubmitValues) => {
		createCategory.mutate(values, { onSuccess: closeCreateModal })
	}
	const removeCategory = () => {
		if (!selectedCategory) return
		deleteCategory.mutate(selectedCategory.id, { onSuccess: closeEditModal })
	}

	const columns: TableColumnsType<AdminCategory> = [
		{
			title: 'Название',
			dataIndex: 'name',
			key: 'name',
			sorter: (a, b) => a.name.localeCompare(b.name, 'ru')
		},
		{
			title: 'Slug',
			dataIndex: 'slug',
			key: 'slug',
			sorter: (a, b) => a.slug.localeCompare(b.slug, 'ru')
		},
		{
			title: 'Порядок сортировки',
			dataIndex: 'sortOrder',
			key: 'sortOrder',
			sorter: (a, b) => a.sortOrder - b.sortOrder
		},
		{
			title: 'Действия',
			key: 'actions',
			fixed: 'right',
			render: (_, category) => (
				<Button
					type='link'
					disabled={isSaving}
					onClick={() => {
						setSelectedCategoryId(category.id)
						setIsEditing(false)
					}}
					className='!font-semibold !text-[#ffe476] hover:!text-[#fff0a8]'
				>
					Изменить
				</Button>
			)
		}
	]

	return (
		<>
			<AdminTableLayout
				title='Категории услуг'
				action={
					<AppButton
						appVariant='outline'
						onClick={() => setIsCreating(true)}
						disabled={isSaving}
					>
						Добавить
					</AppButton>
				}
			>
				{isError ? (
					<p className='py-8 text-center text-red-400'>
						Не удалось загрузить список категорий.
					</p>
				) : (
					<DataTable<AdminCategory>
						dataSource={categories}
						columns={columns}
						rowKey='id'
						loading={isLoading}
						alwaysVisibleKeys={['actions']}
					/>
				)}
			</AdminTableLayout>

			<SettingsModal
				open={selectedCategory !== null}
				onCancel={closeEditModal}
				onEdit={() => setIsEditing(true)}
				onCancelEdit={() => setIsEditing(false)}
				onDelete={removeCategory}
				isEditing={isEditing}
				isSaving={isSaving}
				editFormId={CATEGORY_FORM_ID}
				deleteTitle='Удаление категории'
				deleteDescription='Удалить категорию? Категорию с услугами удалить нельзя.'
			>
				{selectedCategory && (
					<CategorySettings
						key={selectedCategory.id}
						category={selectedCategory}
						formId={CATEGORY_FORM_ID}
						isCreating={false}
						isEditing={isEditing}
						isSaving={isSaving}
						onSubmit={saveCategory}
					/>
				)}
			</SettingsModal>

			<SettingsModal
				open={isCreating}
				onCancel={closeCreateModal}
				isCreating
				isSaving={createCategory.isPending}
				editFormId={CATEGORY_FORM_ID}
			>
				{isCreating && (
					<CategorySettings
						category={null}
						formId={CATEGORY_FORM_ID}
						isCreating
						isEditing
						isSaving={createCategory.isPending}
						onSubmit={addCategory}
					/>
				)}
			</SettingsModal>
		</>
	)
}
