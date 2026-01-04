import { EventEmitter } from '@angular/core';
/**
 * Telephone 组件接口定义
 */
export interface Telephone {
    /** 组件类型，mobile->手机, phone->固话, 默认手机 */
     type: 'mobile' | 'phone';
    /** 占位符 */
    placeholder?: string;
    /** 是否开启验证 */
    validate?: boolean;
    /** 错误信息定义 */
    errorMsg?: string;
    /** 格式处理回调 */
    format?: (v: ItemsValue) => {};
    /** 获取焦点回调 */
    focus?: EventEmitter<ItemsValue>;
    /** 失去焦点回调 */
    blur?: EventEmitter<ItemsValue>;
    /** 当输入变化时回调 */
    change?: EventEmitter<ItemsValue[]>;
}

export interface ItemsValue {
    value: number;
    validate?: boolean;
    zone?: string;
}
