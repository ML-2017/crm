import { Component, Input, ViewChild, Injector, OnInit, ComponentFactoryResolver, ViewContainerRef, ComponentRef } from '@angular/core';
import { SVColumn } from '../../../interface/component/sv.interface';
import { BasePrint } from '../../../shared/prints-tpl/base.print';
import { cloneDeep, first } from 'lodash';
import { deepGet } from '../../../utils/utils-function';
import { SalereqService } from '../../../service/salereq.service';
import { NzModalRef } from 'ng-zorro-antd';

@Component({
    templateUrl: './kdk-check-single.html',
    styleUrls: ['./kdk-check-single.less'],
})

export class TransfersKdkCheckSingle extends BasePrint implements OnInit {
    /** 页面标题 */
    @Input() title: string = null;
    /** 打印数据 */
    @Input() data: any = null;
    /** 栏目配置 */
    @Input() columns: SVColumn[] = [];
    /** 打印模板类型 */
    @Input() type: number;
    /** 打印模板类 */
    @Input() printTplClass: any | any[] = null;
    /** 工厂服务 */
    factoryResolver: ComponentFactoryResolver;
    /** 克隆数据 */
    cloneData: any = null;
    /** 打印实例 */
    printInstances: ComponentRef<any>[] = [];
    /** 获取对象安全属性 */
    deepGet: Function = deepGet;

    @ViewChild('printTplContainer', { read: ViewContainerRef, static: false }) printTplContainer: ViewContainerRef;

    constructor(protected _injector: Injector,
        private _salereqService: SalereqService,
        private modal: NzModalRef,) {
        super(_injector);
    }

    ngOnInit(): void {
        this.cloneData = cloneDeep(this.data);
        this.factoryResolver = this._injector.get(ComponentFactoryResolver);
    }

    /**
     * 移除数据行
     * @param {any} item 数据行
     * @param {number} key 当前对象key
     */
    clear(item, key): void {
        delete this.cloneData[key];
    }

    /** 重置移除数据 */
    resetData(): void {
        this.cloneData = cloneDeep(this.data);
    }

    get objKeys(): any[] {
        return Object.keys(this.cloneData);
    }
    //数据转换
    changeDtlData(data) {
        let list: any = {}
        list.cpersonname = data.operator_to ? data.operator_to.name : '';
        list.ccusname = data.company_to ? data.company_to.name : '';
        list.region = data.area;
        list.hk_date = '';
        list.bank = '';
        list.amount = data.amount;
        list.hk_user = data.payer_from ? data.payer_from.name : '';
        list.cdepname = data.dept_to ? data.dept_to.name : '';
        list.memo = data.memo;
        return list
    }
    changeExtraData(data) {
        let list: any = {}
        list.id = data.id;
        list.creator = data.manager_from;
        list.updater = data.updater;
        list.created_at = data.apply_at;
        list.userjskj_name = data.userjskj ? data.userjskj.name : '';
        list.isBottomData = 'sgzk';
        list.skxtype_from_name = data.skxtype_from_name;
        list.skxtype_to_name = data.skxtype_to_name;
        list.userxskj_name = data.userxskj ? data.userxskj.name : '';
        return list
    }
    /** 打印预览 */
    printView(item, idx): void {
        this.printInstances = [];
        this.printTplContainer.clear();
        this.printInstances[idx] = this.printTplContainer.createComponent(
            this.factoryResolver.resolveComponentFactory(this.printTplClass)
        );
        this.printInstances[idx].instance.paperSize = 'a5';
        this.printInstances[idx].instance.data = item[0];
        this.printInstances[idx].instance.extraData = this.changeExtraData(item[0])
        this.printInstances[idx].instance.dtlData = this.changeDtlData(item[0])
        this.printInstances[idx].instance.is_customer_no = false;
        if (Array.isArray(item)) {
            this.printInstances[idx].instance.printParams = { type: this.type, model_id: first(item).id };
        } else {
            this.printInstances[idx].instance.printParams = { type: this.type, model_id: item.id };
        }
        setTimeout(() => {
            this.printInstances[idx].instance.print(true);
        }, 100);
    }

    /** 批量打印 */
    batchPrint(): void {
        this.printInstances = [];
        this.printTplContainer.clear();
        this.objKeys.forEach((key, idx) => {
            this.printInstances[idx] = this.printTplContainer.createComponent(
                this.factoryResolver.resolveComponentFactory(this.printTplClass)
            );
            this.printInstances[idx].instance.paperSize = 'a5';
            this.printInstances[idx].instance.isLoop = true;
            this.printInstances[idx].instance.data = this.cloneData[key][0];
            this.printInstances[idx].instance.extraData = this.changeExtraData(this.cloneData[key][0]);
            this.printInstances[idx].instance.dtlData = this.changeDtlData(this.cloneData[key][0]);
            this.printInstances[idx].instance.is_customer_no = false;
            this.printInstances[idx].instance.printParams = { type: this.type, model_id: key };

        });
        setTimeout(() => {
            // 批量创建打印日志
            this.objKeys.forEach((key, idx) => {
                this._salereqService
                    .createPrintLog({ type: this.type, model_id: Number(key) })
                    .subscribe(res => {
                        if (res.code === 0) {
                            this.modal.close(true);
                        }
                    });
            });
        }, 1000);
    }
}
