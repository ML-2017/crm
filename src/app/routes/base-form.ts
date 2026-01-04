import { Injector, ViewChild, ChangeDetectorRef, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { SettingsService } from '@delon/theme';
import { CacheService } from '@delon/cache';
import { SFSchema, SFComponent } from '@delon/form';
import { isEmpty, isObject, pickBy, isNull } from 'lodash';
import { filterAttr } from '../utils/utils';
import { deepGet } from '../utils/utils-function';
import { format } from 'date-fns';
import { FormGroup } from '@angular/forms';
import { ModalHelper } from '@delon/theme';

/**
 * Form基础类
 */
export class BaseForm implements AfterViewInit {
    /** 获取对象属性安全值 */
    deepGet: Function = deepGet;
    /** 缓存数据 */
    cacheService: CacheService;
    /** 设置服务类 */
    settingsService: SettingsService;
    /** 主单数据 */
    masterRecord: any;
    /** 表单只读项: 在创建表单时, 可能需要设置一些项为只读模式 */
    readOnlys: string[] = [];
    /** 表单项目 */
    schema: SFSchema;
    /** 额外的提交参数: 默认直接筛选当前表单项目 schema, 当还有额外的提交参数时在这里配置 */
    fromItemKeys: string[] = [];
    /** 变更检测 */
    cd: ChangeDetectorRef;
    /** 路由 */
    router: Router;
    /** 模态框 */
    modalHelper: ModalHelper;

    constructor(private baseInjector: Injector) {
        this.cacheService = this.baseInjector.get(CacheService);
        this.cd = this.baseInjector.get(ChangeDetectorRef);
        this.settingsService = this.baseInjector.get(SettingsService);
        this.router = this.baseInjector.get(Router);
        this.modalHelper = this.baseInjector.get(ModalHelper);
    }

    @ViewChild('sf', {static: false}) sf: SFComponent; // 静态

    ngAfterViewInit(): void {
        this.afterViewInit();
    }

    /**
     * 设置表单只读项
     * @param {SFSchema} sfscheam
     */
    setFromReadOnlys(sfscheam: SFSchema): void {
        if (isEmpty(this.readOnlys)) return;
        this.readOnlys.forEach((val) => {
            sfscheam.properties[val].readOnly = true;
        });
    }

    /**
     * 检测指定表单项是否设置为只读
     * @param {string} field
     * @returns {boolean}
     */
    isCheckReadonly(field: string): boolean {
        return this.readOnlys.includes(field);
    }

    /**
     * 筛选指定属性
     * @param {any} data
     * */
    filterAttribute(data: any): any {
        const keys = this.fromItemKeys.concat(Object.keys(this.schema.properties));
        return filterAttr(keys, data);
    }

    /** 初始化完组件视图回调 */
    afterViewInit(): void {}

    /**
     * 格式化日期
     * @param {object} formObj 原对象
     * @param {string} fields 控件字段名, 多个用逗号分割
     * @param {string} str 格式化配置
     */
    dateFormat(formObj: object, fields: string, str: string = 'YYYY-MM-DD'): void {
        const f = fields.split(',');
        f.forEach((field) => {
          //须判断是否有值,否则无值会返回1979年
          if (formObj[field]) {
            if (Array.isArray(formObj[field])) {
                formObj[field] = formObj[field].map(m => m ? format(m, str) : m);
            } else {
                formObj[field] = !isEmpty(field) ? format(formObj[field], str) : formObj[field];
            }
          }
        });
    }

    /** 日期格式化 */
    formatDate(value: string, str: string): string {
        return format(value, str);
    }

    /**
     * 去除对象空值
     * @param {object} object
     * @returns {any}
     */
    removeObjEmptyValue(object): any {
        if (object == null && !isObject(object)) {
            return object;
        }
        return pickBy(object, (v => !isNull(v) && v !== ''));
    }

    /**
     * 设置表单禁用项, 只针对FormGroup构建动态表单, 如果是编辑需在值写入后开调用
     * @param {FormGroup} form 表单
     * @param {string[]} formKeys 禁用项KEY
     * @param {boolean} bool 是否禁用
     * @returns {void}
     */
    setFormDisabledItems(form: FormGroup, formKeys: string[], bool: boolean = true): void {
        if (Array.isArray(formKeys)) {
            formKeys.forEach((key) => {
                if (!form.get(key)) return;
                bool ? form.get(key).disable() : form.get(key).enable();
            });
        }
    }
}
