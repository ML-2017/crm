import { Component, Input, ViewChild, Injector, OnInit, ComponentFactoryResolver, ViewContainerRef, ComponentRef } from '@angular/core';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { BasePrint } from '../../../../shared/prints-tpl/base.print';
import { NzModalRef } from 'ng-zorro-antd';
import { deepGet } from '../../../../utils/utils-function';

@Component({
  templateUrl: './handover-check-single.html',
  styleUrls: ['./handover-check-single.less'],
})

export class LogisticsManagementHandoverCheckSingle extends BasePrint implements OnInit {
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
    private modal: NzModalRef,) {
    super(_injector);
  }

  ngOnInit(): void {
    this.factoryResolver = this._injector.get(ComponentFactoryResolver);
  }

  /** 打印预览 */
  printView(item, idx): void {
    console.log('123123123123',item)
    this.printInstances = [];
    this.printTplContainer.clear();
    this.printInstances[idx] = this.printTplContainer.createComponent(
      this.factoryResolver.resolveComponentFactory(this.printTplClass)
    );
    this.printInstances[idx].instance.paperSize = 'a4';
    this.printInstances[idx].instance.data = item
    setTimeout(() => {
      this.printInstances[idx].instance.print(true);
    }, 100);
  }

  /** 批量打印 */
  batchPrint(): void {
    this.printInstances = [];
    this.printTplContainer.clear();
    this.data.forEach((item, idx) => {
      this.printInstances[idx] = this.printTplContainer.createComponent(
        this.factoryResolver.resolveComponentFactory(this.printTplClass)
      );
      this.printInstances[idx].instance.paperSize = 'a4';
      this.printInstances[idx].instance.isLoop = true;
      this.printInstances[idx].instance.data = item;
    });
    setTimeout(() => {
      this.printInstances.forEach((instance) => {
        instance.instance.print();
        this.modal.close(true);
      });
    }, 1000);
  }
}
