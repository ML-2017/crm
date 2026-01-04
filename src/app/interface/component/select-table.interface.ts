import { NzTreeNodeOptions } from 'ng-zorro-antd';
import { Observable } from 'rxjs';
import { SFSchema } from '@delon/form';

/**
 * 表格选择框接口定义
 */
export interface SelectTable {
    /** 选择框标题 */
    title?: string;
    /** 请求url接口, 必填 */
    url: string;
    /** 弹出框大小 */
    modalSize?: string | number;
    /** 是否可用 */
    disabled?: boolean;
    /** 当前值 */
    inputValue?: string;
    /** 左边树参数配置 */
    treeParam?: string;
    /** 左边树数据源 */
    treeData?: NzTreeNodeOptions;
    /** 弹出框TABLE列描述 */
    tableColumn: SelectTableColumn[];
    /** 左侧树配置描述 */
    treeConfig?: treeConfig;
    /** 搜索参数设置 */
    searchParam?: string;
    /** 搜索配置 */
    searchSchema?: SFSchema;
    /** 标签TAG列设置 */
    showTags?: SelectShowTagColumn[];
    /** 表格TAG列设置 */
    showTable?: SelectTableColumn[];
    /** 删除已选择项,showTag,showTable有效时 */
    remove(item: any): void;
    /** 点击选择框时 */
    select(): void;
    /** 获取已选项id集合 */
    getIds(): number[];
    /** 获取已选项 */
    getSelectItems(): any[];
}

export interface SelectTableColumn {
    /** 标题 */
    title: string;
    /** 字段 */
    index: string;
    /** 类型 */
    type?: 'radio' | 'checkbox';
}

/** 列配置 */
export interface FSColumn {
    /** 类型 */
    type?: 'radio' | 'checkbox';
    /** 列标题 */
    title: string;
    /** 列显示字段 */
    index: string;
    /** 格式化列值 */
    format?: (item: any, col: SelectTableColumn) => string;
    /** 列图标配置 */
    icon?: ColIcon;
    /** 列宽 */
    width?: string | number;
    /** 固定前后列，当指定时务必指定 `width` 否则视为无效 */
    fixed?: 'left' | 'right';
    /** 统计类型，现支持合计 */
    statistical?: 'sum';
    [key: string]: any;
}

/** 列图标类型 */
export interface ColIcon {
    iconName: string;
    isShow?: (v) => boolean;
    color?: string;
}

export interface SelectShowTagColumn extends SelectTableColumn {}

export interface TableConfig {
    /** 正常或迷你类型，default or small or middle */
    size?: 'default' | 'small' | 'middle';
    /** 是否展示外边框和列边框 */
    bordered?: boolean;
    /** 是否在前端分页 */
    frontPagination?: boolean;
    /** 每页显示多少条, 可双向绑定 */
    pageSize?: number;
    /** 是否显示分页器 */
    showPagination?: boolean;
    /** 页数选择器可选值 */
    pageSizeOptions?: number[];
    /** 是否可以快速跳转至某页 */
    showQuickJumper?: boolean;
    /** 是否可以改变 nzPageSize */
    showSizeChanges?: true;
    /** 只有一页时是否隐藏分页器 */
    hideOnSinglePage?: boolean;
}

export interface treeConfig {
    /** 支持点选多个节点 */
    multiple?: boolean;
    /** 默认展开所有节点 */
    expandAll?: boolean;
    /** 节点前添加 Checkbox 复选框 */
    checkable?: boolean;
    /** 节点前添加展开图标 */
    showExpand?: boolean;
    /** 是否展示连接线 */
    showLine?: boolean;
}

export interface selectEnum {
    [key: string]: any;
    /** 是否禁用状态 */
    disabled?: boolean;
    /** 文本 */
    label?: any;
    /** 值 */
    value?: any;
}

export interface searchSchema {
    /** 目前支持类型, input:文本框，select:下拉选择框，date: 日期选择 */
    type: 'input' | 'select' | 'date';
    /** label */
    label?: string;
    /** 异步数据 */
    asyncData: () => Observable<selectEnum[]>;
}