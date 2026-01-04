import { Component, Input, ViewChild, Injector, OnInit, ComponentFactoryResolver, ViewContainerRef, ComponentRef } from '@angular/core';
import { SVColumn } from '../../../interface/component/sv.interface';
import { BasePrint } from '../../../shared/prints-tpl/base.print';
import { cloneDeep } from 'lodash';
import { deepGet } from '../../../utils/utils-function';

@Component({
    templateUrl: './check-single.html',
    styleUrls: ['./check-single.less'],
})

export class TransfersCheckSingle extends BasePrint implements OnInit {
    /** 页面标题 */
    @Input() title: string = null;
    /** 打印数据 */
    @Input() data: any[] = [];
    /** 栏目配置 */
    @Input() columns: SVColumn[] = [];
    /** 打印模板类型 */
    @Input() type: number;
    /** 打印模板类 */
    @Input() printTplClass: any | any[] = null;
    /** 工厂服务 */
    factoryResolver: ComponentFactoryResolver;
    /** 克隆数据 */
    cloneData: any[] = [];
    /** 打印实例 */
    printInstances: ComponentRef<any>[] = [];
    /** 获取对象安全属性 */
    deepGet: Function = deepGet;

    @ViewChild('printTplContainer', { read: ViewContainerRef, static: false }) printTplContainer: ViewContainerRef;

    constructor(protected _injector: Injector) {
        super(_injector);
    }

    ngOnInit(): void {
        this.cloneData = cloneDeep(this.data);
        this.factoryResolver = this._injector.get(ComponentFactoryResolver);
    }

    /**
     * 移除数据行
     * @param {any} 数据行
     * @param {number} index 当前数据行下标
     */
    clear(item, index): void {
        this.cloneData.splice(index, 1);
    }

    /** 重置移除数据 */
    resetData(): void {
        this.cloneData = cloneDeep(this.data);
    }

    /** 打印预览 */
    printView(item, idx): void {
        this.printInstances = [];
        this.printTplContainer.clear();
        if (Array.isArray(this.printTplClass)) {
            this.printTplClass.forEach((ptc) => {
                if (ptc.term(item)) {
                    this.printInstances[idx] = this.printTplContainer.createComponent(
                        this.factoryResolver.resolveComponentFactory(ptc.class)
                    );
                }
            });
        } else {
            this.printInstances[idx] = this.printTplContainer.createComponent(
                this.factoryResolver.resolveComponentFactory(this.printTplClass)
            );
        }
        this.printInstances[idx].instance.extraData = item;
        this.printInstances[idx].instance.printParams = {type: this.type, model_id: item.id};
        setTimeout(() => {
            this.printInstances[idx].instance.print(true);
        }, 100);
    }

    /** 批量打印 */
    batchPrint(): void {
        this.printInstances = [];
        this.printTplContainer.clear();
        this.cloneData.forEach((item, key) => {
            if (Array.isArray(this.printTplClass)) {
                this.printTplClass.forEach((ptc) => {
                    if (ptc.term(item)) {
                        this.printInstances[key] = this.printTplContainer.createComponent(
                            this.factoryResolver.resolveComponentFactory(ptc.class)
                        );
                    }
                });
            } else {
                this.printInstances[key] = this.printTplContainer.createComponent(
                    this.factoryResolver.resolveComponentFactory(this.printTplClass)
                );
            }
            this.printInstances[key].instance.isLoop = true;
            this.printInstances[key].instance.extraData = item;
            this.printInstances[key].instance.printParams = {type: this.type, model_id: item.id};
        });
        setTimeout(() => {
            this.printInstances.forEach((instance) => {
                instance.instance.print();
            });
        }, 500);
    }
}
