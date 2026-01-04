export interface exportXlsx {
    /** 数据接口URL */
    url: string;
    /** 字段列描述 */
    columns: checkboxColumns;
}

export interface checkboxColumns {
    /** 列标题 */
    title: string,
    /** 列数据在数据项中对应的 key */
    index: string,
    /** 选中状态 */
    checked?: boolean;
}