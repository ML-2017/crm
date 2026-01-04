import { SFSchema } from '@delon/form';
import { treeConfig, FSColumn, TableConfig } from '../../interface/component/select-table.interface';


export interface selectModal {
    /** 选择内容url */
    url: string;
    /** 查询参数 */
    params?: any;
    /** 配置多条件查询 */
    searchSchema?: SFSchema;
    /** 设置表格行类名 */
    rowClassName?: (item: any, i: number) => string;
    /** 数据预处理 */
    resProcess?: (item: any[]) => any[];
    /** 当无内容时新增按钮调用函数 */
    noResultAddFunCallback?: (comp) => void;
    /** 点击按查询按钮时回调函数 */
    confirmQueryFruit?: (item: any, instance: any) => void;
    /** 点击确认按钮|双击行确认后回调 */
    beforeConfirm?: (item: any | any[], instance: any) => boolean;
    /** 是否显示按查询结果按钮 */
    isShowQueryBtn?: boolean;
    /** 当内容多时滚动条 */
    scroll?: {x?: string, y?: string};
    /** 列字段配置 */
    columns: FSColumn[];
    /** 占位符 */
    placeholder?: string;
    /** 选择弹出框大小 */
    modalSize?: 'sm' | 'md' | 'lg' | 'xl' | number;
    /** 用来动态配置文本框字段, 只有配置了filterId才生效 */
    aliasInputField?: {id: string | number, name: string};
    /** 由于传进来的对象层级的未知性, 故可指定组件返回字段值 */
    specifyId?: string;
    /** 回显示数据是获取的完整数据 */
    attr_path?: string;
    /** 由于传进来的对象层级的未知性, 故有时需配置指定id */
    filterId?: string;
    /** 主由于传进来的对象层级的未知性, 故有时需配置指定name */
    filterName?: string;
    /** 配置组件查询参数 */
    searchParam?: string;
    /** 是否显示搜索 */
    isShowSearch?: boolean;
    /** 回显示数据是获取的完整数据 */
    attr?: any;
    /** 显示选择项详细数据配置, 表格形式 */
    showTable?: any[];
    /** 显示选择项详细数据配置, 标签形式 */
    showTags?: any[];
    /** 多选时标签显示数据路径, 默认 name */
    checkboxTagPath?: string;
    /** 树形选择 */
    treeConfig?: treeConfig;
    /** 表格配置 */
    tableConfig?: TableConfig;
}

export interface treeSelect {
    url: string;
}
