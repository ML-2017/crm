import { ACLCanType } from '@delon/acl';

export interface SVColumn {
    /** 列类型 */
    type?: 'link' | 'none';
    /** 标题 */
    title: string;
    /** 字段标识 */
    index: string;
    /** 自定义渲染ID */
    render?: string;
    /** 权限配置 */
    acl?: ACLCanType;
    /** 标题自定义渲染ID */
    renderTitle?: string;
    /** 点击事件 */
    click?: (item: any) => void;
    [key: string]: any;
}
