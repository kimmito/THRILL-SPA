import { createStyles } from 'antd-style'

export const useDataTableStyles = createStyles(({ css, prefixCls }) => {
	const antCls = `.${prefixCls}`

	return {
		customTable: css`
			${antCls}-table {
				background: #191526;
				border-radius: 1rem;
				overflow: hidden;
				border: 1px solid #786a99;
				box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45);

				${antCls}-table-thead > tr > th {
					background: #0e0c15 !important;
					color: #e8e8e8 !important;
					font-family: 'Sekuya', sans-serif;
					font-weight: 400;
					font-size: 14px;
					letter-spacing: 0.6px;
					text-transform: uppercase;
					padding: 16px 16px !important;
					border-bottom: 2px solid #ffe476 !important;
					white-space: nowrap;
				}
				${antCls}-table-thead > tr > th::before {
					background-color: #786a99 !important;
				}

				${antCls}-table-thead .${antCls}-table-column-sorter {
					color: #786a99;
				}
				${antCls}-table-thead .${antCls}-table-column-sorter-up.active,
        ${antCls}-table-thead .${antCls}-table-column-sorter-down.active {
					color: #ffe476;
				}

				${antCls}-table-cell-fix-left,
				${antCls}-table-cell-fix-right {
					background: #191526 !important;
				}
				${antCls}-table-thead > tr > ${antCls}-table-cell-fix-left,
        ${antCls}-table-thead > tr > ${antCls}-table-cell-fix-right {
					background: #0e0c15 !important;
					z-index: 4;
				}
				${antCls}-table-cell-fix-left-last::after {
					box-shadow: inset 10px 0 8px -8px rgba(0, 0, 0, 0.6) !important;
				}
				${antCls}-table-cell-fix-right-first::after {
					box-shadow: inset -10px 0 8px -8px rgba(0, 0, 0, 0.6) !important;
				}

				${antCls}-table-tbody > tr > td {
					padding: 12px 16px !important;
					font-size: 16px;
					color: #cccccc;
					background: #191526;
					border-bottom: 1px solid #786a99 !important;
					transition:
						background 0.18s ease,
						color 0.18s ease;
				}
				${antCls}-table-tbody > tr:nth-child(even) > td {
					background: #211b33;
				}
				${antCls}-table-tbody > tr:hover > td {
					background: #2a2342 !important;
					color: #e8e8e8;
				}
				${antCls}-table-tbody > tr:hover > ${antCls}-table-cell-fix-left,
        ${antCls}-table-tbody > tr:hover > ${antCls}-table-cell-fix-right {
					background: #2a2342 !important;
				}
				${antCls}-table-tbody > tr.${antCls}-table-row-selected > td {
					background: rgba(255, 228, 118, 0.12) !important;
					color: #ffe476;
				}

				${antCls}-table-body,
				${antCls}-table-content {
					scrollbar-width: thin;
					scrollbar-color: #786a99 #241d36;
				}
				${antCls}-table-body::-webkit-scrollbar,
				${antCls}-table-content::-webkit-scrollbar {
					width: 10px;
					height: 10px;
				}
				${antCls}-table-body::-webkit-scrollbar-track,
				${antCls}-table-content::-webkit-scrollbar-track {
					background: #241d36;
				}
				${antCls}-table-body::-webkit-scrollbar-thumb,
				${antCls}-table-content::-webkit-scrollbar-thumb {
					background: #786a99;
					border-radius: 999px;
					border: 2px solid #241d36;
				}
				${antCls}-table-body::-webkit-scrollbar-thumb:hover,
				${antCls}-table-content::-webkit-scrollbar-thumb:hover {
					background: #8f7eb7;
				}
				${antCls}-table-body::-webkit-scrollbar-thumb:active,
				${antCls}-table-content::-webkit-scrollbar-thumb:active {
					background: #ffe476;
				}

				${antCls}-table a {
					color: #ffe476;
					font-weight: 700;
					border-bottom: 1px dashed transparent;
					transition:
						color 0.2s ease,
						border-color 0.2s ease;
				}
				${antCls}-table a:hover {
					color: #e8e8e8;
					border-bottom-color: #ffe476;
				}
			}
		`,
		pagination: css`
			--ant-pagination-item-bg: #0e0c15 !important;
			--ant-pagination-item-link-bg: #0e0c15 !important;
			--ant-pagination-item-active-bg: #ffe476 !important;
			--ant-pagination-active-bg: #ffe476 !important;
			--ant-pagination-hover-bg: #1f1930 !important;
			--ant-pagination-item-active-color: #0e0c15 !important;
			--ant-select-selector-bg: #dddddd !important;
			display: flex;
			align-items: center;
			flex-wrap: wrap;
			justify-content: flex-end;
			gap: 8px;
			margin: 20px 0 8px !important;
			font-family: 'Arsenal SC', sans-serif;
			font-size: 15px;

			&&
				.${antCls}-pagination-item,
				&&
				.${antCls}-pagination-prev,
				&&
				.${antCls}-pagination-next,
				&&
				.${antCls}-pagination-jump-prev,
				&&
				.${antCls}-pagination-jump-next {
				background: #0e0c15 !important;
				border: 1px solid #2a2342 !important;
				border-radius: 8px !important;
			}
			&& .${antCls}-pagination-item a,
			&& .${antCls}-pagination-item-link {
				color: #cccccc !important;
				background: #0e0c15 !important;
			}
			&&
				.${antCls}-pagination-item:hover,
				&&
				.${antCls}-pagination-prev:hover,
				&&
				.${antCls}-pagination-next:hover,
				&&
				.${antCls}-pagination-jump-prev:hover,
				&&
				.${antCls}-pagination-jump-next:hover {
				background: #1f1930 !important;
				border-color: #ffe476 !important;
			}
			&& .${antCls}-pagination-item:hover a,
			&&
				.${antCls}-pagination-prev:hover
				.${antCls}-pagination-item-link,
				&&
				.${antCls}-pagination-next:hover
				.${antCls}-pagination-item-link {
				color: #ffe476 !important;
				background: #1f1930 !important;
			}
			&&
				.${antCls}-pagination-item-active,
				&&
				.${antCls}-pagination-item-active:hover {
				background: #ffe476 !important;
				border-color: #ffe476 !important;
			}
			&& .${antCls}-pagination-item-active a,
			&& .${antCls}-pagination-item-active:hover a {
				color: #0e0c15 !important;
				background: #ffe476 !important;
				font-weight: 700;
			}
			&&
				.${antCls}-pagination-disabled,
				&&
				.${antCls}-pagination-disabled:hover {
				background: #14101f !important;
				border-color: #241d36 !important;
			}
			&&
				.${antCls}-pagination-disabled
				.${antCls}-pagination-item-link,
				&&
				.${antCls}-pagination-disabled:hover
				.${antCls}-pagination-item-link {
				color: #4a4258 !important;
				background: #14101f !important;
			}
			&& .${antCls}-select-selector  {
				background: #0e0c15 !important;
				border-color: #2a2342 !important;
				color: #cccccc !important;
			}
			&&
				.${antCls}-select-arrow,
				&&
				.${antCls}-select-selection-item,
				&&
				.${antCls}-pagination-total-text,
				&&
				.${antCls}-pagination-options,
				&&
				.${antCls}-pagination-item-ellipsis {
				color: #cccccc !important;
			}

			@media (max-width: 640px) {
				justify-content: center;

				.${antCls}-pagination-options {
					width: 100%;
					margin-inline: 0;
					text-align: center;
				}
			}
		`,
		columnControls: css`
			display: flex;
			justify-content: flex-end;
			margin-bottom: 16px;
		`,
		columnDropdown: css`
			min-width: 500px;
			max-height: min(60vh, 420px);
			overflow-y: auto;
			padding: 8px;
			background: #0e0c15;
			border: 1px solid #786a99;
			border-radius: 12px;
			box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);

			.${antCls}-checkbox-wrapper {
				display: flex;
				align-items: center;
				gap: 8px;
				width: 100%;
				margin: 0;
				padding: 5px 8px;
				border-radius: 8px;
				color: #e8e8e8;
				font-size: 15px;
				line-height: 1.3;
				transition: background 0.18s ease;
			}
			.${antCls}-checkbox + span {
				white-space: nowrap;
			}
			.${antCls}-checkbox-wrapper:hover {
				background: #1f1930;
			}
			.${antCls}-checkbox-inner {
				background: #191526;
				border-color: #786a99;
			}
			.${antCls}-checkbox-checked .${antCls}-checkbox-inner {
				background: #ffe476;
				border-color: #ffe476;
			}
			.${antCls}-checkbox-checked .${antCls}-checkbox-inner::after {
				border-color: #0e0c15;
			}
		`
	}
})
