import { TableConfig, treeConfig } from '../../../interface/component/select-table.interface';

export const selectTableConfig = {
    tree: <treeConfig>{
        /** 支持点选多个节点 */
        multiple: false,
        /** 默认展开所有节点 */
        expandAll: true,
        /** 节点前添加 Checkbox 复选框 */
        checkable: false,
        /** 节点前添加展开图标 */
        showExpand: true,
        /** 是否展示连接线 */
        showLine: false,
    },
    table: <TableConfig>{
        /** 设置表格大小 */
        size: 'small',
        /** 是否显示边框 */
        bordered: false,
        /** 是否前端分页 */
        frontPagination: false,
        /** 每页显示多少条, 可双向绑定 */
        pageSize: 15,
        /** 是否显示分页器 */
        showPagination: true,
        /** 页数选择器可选值 */
        pageSizeOptions: [ 15, 25, 35, 45, 55 ],
        /** 是否可以快速跳转至某页 */
        showQuickJumper: true,
        /** 是否可以改变 nzPageSize */
        showSizeChanges: true,
        /** 只有一页时是否隐藏分页器 */
        hideOnSinglePage: false,
    }
};
