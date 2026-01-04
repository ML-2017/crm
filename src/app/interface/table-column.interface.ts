/**
 * 表格接口列描述
 */
export interface TableColumn {
    /** 列标题 */
    title: string;
    /** 列数据在数据项中对应的 key */
    index?: string;
    /** 列宽 */
    width?: string;
    /** 类型 */
    type?: 'string' | 'checkbox' | 'radio';
    /** 固定列 */
    fixed?: string;
    /** 按钮组 */
    buttons?: TableBtns[];
}

/**
 * 表格操作按钮接口描述
 */
export interface TableBtns {
    /** 文本 */
    text: string;
    /** 按钮类型 */
    type?: 'del' | 'edit' | 'view';
    /** 点击回调 */
    click?: (record) => any;
    /** 是否需要气泡确认框 */
    popconfirm?: boolean;
}
