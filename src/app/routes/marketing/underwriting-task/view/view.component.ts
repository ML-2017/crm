import { Component, OnInit, Injector } from '@angular/core';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { SalereqService } from '../../../../service/salereq.service';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { CommonService } from '../../../../service/common.service';
import { MarketingUnderwritingTaskEditComponent } from '../edit/edit.component';
import { MarketingUnderwritingTaskDtlEditComponent } from '../task-dtl-edit/task-dtl-edit.component';
import { MarketingUnderwritingTaskDeliveryDtlComponent } from '../delivery-dtl/delivery-dtl.component';

@Component({
  selector: 'app-marketing-underwriting-task-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class MarketingUnderwritingTaskViewComponent extends ViewBasis implements OnInit {
  i: any;
  taskDtl: any = [];
  record: any = {};
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '类型', index: 'type_name' },
    { title: '状态', index: 'status_name', render: 'status_name' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '仓库编码', index: 'storehouse.ncc.code' },
    { title: '仓库名称', index: 'storehouse.name' },
    { title: '存货编码', index: 'material.ncc.code' },
    { title: '存货名称', index: 'material.name' },
    { title: '规格型号', index: 'material.type' },
    { title: '批号', index: 'batch_no' },
    { title: '生产日期', index: 'produced_at' },
    { title: '失效日期', index: 'validated_at' },
    { title: '现存量', index: 'stock.onhandnum', },
    { title: '可用量', index: 'stock.atpnum', },
    { title: '所有仓库现存量', index: 'stock.all_onhandnum' },
    { title: '所有仓库可用量', index: 'stock.all_atpnum' },
    { title: '备注', index: 'memo' },
    { title: '取消原因', index: 'change_reason' },
  ];
  /**任务单明细 */
  taskDtlColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '省份', index: 'province.name' },
    { title: '客户名称', render: 'customer' },
    { title: '商业配送公司', render: 'delivery_company' },
    { title: '部门名称', render: 'dept' },
    { title: '区域经理', render: 'user' },
    { title: '分配数量', index: 'quantity_allocation' },
    {
      title: '库存锁定', index: 'is_lock_stock', type: 'tag',
      tag: {
        1: { text: '是', color: '' },
        0: { text: '否', color: '' },
      },
    },
    { title: '已发货数量', index: 'quantity_shipped' },
    { title: '未发货数量', index: 'quantity_unshipped' },
    {
      title: '操作',
      width: '100px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          acl: {
            ability: ['stock-allocation.dtl.edit']
          },
          click: (record) => {
            this.modal.create(MarketingUnderwritingTaskDtlEditComponent, { i: { stock_allocation_id: this.record.id }, record }, { size: 'md' }).subscribe(() => this.refresh());
          },
        },
        {
          text: '发货明细',
          acl: {
            ability: ['stock-allocation.dtl.list']
          },
          click: (record) => {
            this.modal.create(MarketingUnderwritingTaskDeliveryDtlComponent, { i: { id: 0 }, record }, { size: 1200 }).subscribe(() => this.refresh());
          },
        }
      ]
    },
  ];

  constructor(
    private _salereqService: SalereqService,
    private _injector: Injector,
    private _commonService: CommonService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.initHttpRequest();
    }
    // 设置前端分页
    // this.STConfig.page.front = true;
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal.create(MarketingUnderwritingTaskEditComponent, { record: this.record }, { size: 'md' }).subscribe((bool) => {
      if (bool) {
        this.refresh();
      }
    });
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    // 通知主列表更新
    this.dataSend.notify('underwritingTaskReq');
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void { }

  /** 下一条 */
  next(): void { }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/marketing/underwriting-task/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) != -1) {
      this.rts.title = `包销任务单(${this.record.id})`;
    }

    // 查看
    this.i = await this._salereqService.viewStockAllocation(this.record.id)
      .toPromise()
      .then(res => res.data).catch(error => console.error(error));

    // 查询任务单明细
    this.taskDtl = await this._salereqService.getStockAllocationDtl({ stock_allocation_id: this.i.id })
      .toPromise().then(res => res.data)
      .catch(error => console.error(error));
  }

  // 新增细单
  taskDtlAdd() {
    this.modal
      .createStatic(MarketingUnderwritingTaskDtlEditComponent, { i: { stock_allocation_id: this.i.id } }, { size: 'md' })
      .subscribe(() => this.refresh());
  }

  /** 删除 */
  removeDtl(): void {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.removeStockAllocationDtl(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
