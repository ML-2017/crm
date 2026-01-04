import { Component, Input, ViewChild, Injector, OnInit, ComponentFactoryResolver, ViewContainerRef, ComponentRef } from '@angular/core';
import { SVColumn } from '../../../interface/component/sv.interface';
import { BasePrint } from '../../../shared/prints-tpl/base.print';
import { cloneDeep, first } from 'lodash';
import { deepGet } from '../../../utils/utils-function';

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

  constructor(protected _injector: Injector) {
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
    list.cpersonname = data.operator ? data.operator.name : '';
    list.ccusname = data.company ? data.company.name : '';
    list.region = data.region;
    list.hk_date = data.hk_date;
    list.bank = data.bank;
    list.amount = data.amount;
    list.hk_user = data.hk_user;
    list.cdepname = data.dept ? data.dept.name : '';
    list.memo = data.memo;
    return list
  }
  changeExtraData(data) {
    let list: any = {}
    list.id = data.id;
    list.creator = data.manager;
    list.updater = data.updater;
    list.created_at = data.created_at;
    list.isBottomData = 'updater'
    list.dk_type_name = data.dk_type_name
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
    this.printInstances[idx].instance.extraData = this.changeExtraData(this.deepGet(item[0], 'main'))
    this.printInstances[idx].instance.dtlData = this.changeDtlData(this.deepGet(item[0], 'main'))
    this.printInstances[idx].instance.is_customer_no = true;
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
      this.printInstances[idx].instance.extraData = this.changeExtraData(this.deepGet(this.cloneData[key][0], 'main'))
      this.printInstances[idx].instance.dtlData = this.changeDtlData(this.deepGet(this.cloneData[key][0], 'main'))
      this.printInstances[idx].instance.is_customer_no = true;
      this.printInstances[idx].instance.printParams = { type: this.type, model_id: key };
    });
    setTimeout(() => {
      this.printInstances.forEach((instance) => {
        instance.instance.print();
        console.log(instance, instance.instance);
      });
    }, 1000);
  }
}
