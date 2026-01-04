import { Observable } from 'rxjs';
import { SFSchemaEnumType } from '@delon/form';

export interface SelectModalConfig {
    /** 类型 */
    type: string;
    /** 点位符 */
    title?: string;
    /** 宽度 */
    width?: number;
    /** 高度 */
    height?: number;
    /** 权限访问 */
    acl: {
        /** 角色 */
        role: Role;
        /** 权限点 */
        ability: Ability;
        /** 校验模式 */
        mode: Mode;
    };
}

export interface Role {
    /** 标题 */
    title: string;
    /** 静态数据 */
    staticData?: any[];
    /** 异步数据 */
    asyncData?: (input?: any) => Observable<SFSchemaEnumType[]>;
}

export interface Ability {
    /** 标题 */
    title: string;
    /** 静态数据 */
    staticData?: any[];
    /** 异步数据 */
    asyncData?: (input?: any) => Observable<SFSchemaEnumType[]>;
}

export interface Mode {
    /** 标题 */
    title: string;
    /** 异步数据 'allOf'; 'oneOf' */
    staticData?: string[];
}
