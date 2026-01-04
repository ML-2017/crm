import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef, forwardRef } from '@angular/core';
import { ItemsValue } from '../../../interface/component/telephone.interface';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
    selector: 'fs-telephone',
    templateUrl: './telephone.component.html',
    styleUrls: ['./telephone.component.less'],
    providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => TelephoneComponent),
        multi: true,
    }],
    host: {
        '[class.telephone]': 'true',
    },
})
export class TelephoneComponent implements OnInit {
    /** 号码列表 */
    items: ItemsValue[];
    /** 正则(手机格式) */
    mobileReg: RegExp = /^[1][3,4,5,7,8][0-9]{9}$/;
    /** 正则(固话) */
    phoneReg: RegExp = /^([0-9]{3,4}-)?[0-9]{7,8}$/;
    /** 手机或固话 */
    @Input() type: 'phone' | 'mobile' = 'mobile';
    /** 占位符 */
    @Input() placeholder: string;
    /** 提示信息 */
    @Input() errorMsg: string;
    /** 是否开启验证 */
    @Input() validate: boolean;
    /** 格式处理 */
    @Input() format: (v: ItemsValue[])=>{};
    /** change事件 */
    @Output() change: EventEmitter<ItemsValue[]> = new EventEmitter();
    /** 获取焦点时 */
    @Output('focus') onfocus: EventEmitter<ItemsValue> = new EventEmitter();
    /** 获取焦点时 */
    @Output('blur') onblur: EventEmitter<ItemsValue> = new EventEmitter();
    onChange: (value: any | any[]) => void = () => null;
    onTouched: () => void = () => null;
    /** 只读 */
    @ViewChild('tel', { static: true }) tel: ElementRef;

    constructor() {}

    ngOnInit(): void {
        this.placeholder = this.type === 'mobile' ?  '请填写手机号' : '请填写固话';
        this.initData();
    }

    className(): string {
        return this.items.length > 1 ? 'telephone-list multi' : 'telephone-list';
    }

    /** 初始化数据 */
    initData(): void {
        if (this.type === 'mobile') {
            this.items = [{value: null}];
        } else if (this.type === 'phone') {
            this.items = [{value: null, zone: ''}];
        }
    }

    /** 新增 */
    add(): void {
        this.items.push({value: null});
    }

    /**
     * 文本框输入时
     * @param {ItemsValue} item
     * @param {number} index
     */
    onInput(item: ItemsValue, index: number): void {
        const arr = (<ItemsValue[]>this.items.filter(v => !!v.value)),
            regExp = this.type === 'mobile' ?
                this.mobileReg.test(item.value && item.value.toString()) :
                this.phoneReg.test(item.value && `${item.zone}-${item.value}`.toString()),
            fun = () => (typeof this.format === 'function') ? this.format(arr) : this.change.emit(arr);
        if (this.validate) {
            if (!regExp && this.type === 'mobile') {
                this.errorMsg = '手机号格式错误';
            } else if (!regExp && this.type === 'phone') {
                this.errorMsg = !(item.zone.length >= 3) ? '请正确填写区号' : '固话格式错误';
            }
            item.validate = !regExp;
            if (!regExp) return;
            fun();
        } else if (arr.length) {
            fun();
        }
        this.strArray();
    }

    /**
     * 获取焦点回调
     * @param {ItemsValue} item
     * @param {number} index 当前所在数组位置
     */
    focus(item: ItemsValue): void {
        this.onfocus.emit(item);
    }

    /**
     * 失去焦点回调
     * @param {ItemsValue} item
     * @param {number} index 当前所在数组位置
     */
    blur(item: ItemsValue): void {
        this.onblur.emit(item);
    }

    /**
     * 移除
     * @param {number} index 当前所在数组位置
     */
    remove(index: number): void {
        this.items.splice(index, 1);
        this.strArray();
    }

    /**
     * 将模型中的新值写入视图或 DOM 属性中
     * @param {any | any[]} value
     */
    writeValue(value: any | any[]) {
        if (value && value.length) {
            this.items = this.dataTransform(value);
        } else {
            this.initData();
        }
    }

    /**
     * 注册控制值更改时调用的函数
     * @param {(value: string | string[]) => void)} fn
     */
    registerOnChange(fn: (value: any | any[]) => void): void {
        this.onChange = fn;
    }

    /**
     * 注册当控件被访问时调用的函数
     * @param {fn: () => void} fn
     */
    registerOnTouched(fn: () => void): void {
        this.onTouched = fn;
    }

    /** 转换成字符串数组 */
    strArray(): void {
        let arr: string[] | number[];
        if (this.type === 'mobile') {
            arr = this.items.filter(v => !!v.value).map(m => m.value);
            this.onChange(arr);
        } else if (this.type === 'phone') {
            arr = this.items.filter(v => !!v.value).map(m => `${m.zone}-${m.value}`);
            this.onChange(arr);
        }
    }

    /**
     * 数据转换
     * @param {any[]} data
     */
    dataTransform(data: any[]): any[] {
        if (this.type === 'mobile') {
            return data.map(m => {
                return {value: m};
            });
        } else if (this.type === 'phone') {
            const arr = data.map(m => m.split('-'));
            return arr.map(m => {
                return {zone: m[0], value: m[1]};
            });
        }
    }
}
