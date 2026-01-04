import {
  Component,
  OnInit,
  Injector,
  ViewChild,
  ViewContainerRef,
  ComponentRef,
  OnDestroy,
} from '@angular/core';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { STChange } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { deepGet } from '@delon/util';
import { CommonService } from '../../../../service/common.service';
import { FlowService } from '../../../../service/flow.service';
import { SettlementApplyListEditComponent } from '../edit/edit.component';
import { SettlementApplyEditComponent } from '../payee-form/payee-form.component';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { SettlementApplyPayeeDetailListComponent } from '../payee-detail/list.component';
import { DiscountSumDetailListComponent } from '../../../discount/sum-detail/list/list.component';
import { SettlementApplyApplyDetailComponent } from '../apply-detail/apply-detail.component';
import { SettlementApplyApplyPayeeAllotComponent } from '../apply-payee-allot/apply-payee-allot.component';
import { SettlementApplyApplyUnsettledComponent } from '../apply-unsettled/apply-unsettled.component';

@Component({
  selector: 'app-settlement-apply-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.component.less'],
})
export class SettlementApplyViewComponent extends ViewBasis
  implements OnInit, OnDestroy {
  record: any = {};
  i: any;
  /** 当前激活的Tab面板的序列号 */
  tabIndex: number = 0;
  /** 费用显示 */
  isCostShow: boolean = true;

  /** 审批流数据 */
  flowData: Flows;

  exportUrl: string = '/settlement/drug_flow/export';
  /** 付款明细实例 */
  payeeDetailInstance: ComponentRef<SettlementApplyPayeeDetailListComponent>;
  /** 结算明细实例 */
  detailInstance: ComponentRef<SettlementApplyApplyDetailComponent>;
  /** 付款明细分配实例 */
  payeeAllotInstance: ComponentRef<SettlementApplyApplyPayeeAllotComponent>;
  /** 未结算完退货单实例 */
  unsettledInstance: ComponentRef<SettlementApplyApplyUnsettledComponent>;
  /** 票折明细实例 */
  discountDtlInstance: ComponentRef<DiscountSumDetailListComponent>;

  /** 结算明细 */
  @ViewChild('detail', { read: ViewContainerRef, static: false })
  detail: ViewContainerRef;
  /** 付款明细 */
  @ViewChild('payeeDtl', { read: ViewContainerRef, static: false })
  payeeDtl: ViewContainerRef;
  /** 付款明细分配 */
  @ViewChild('payeeAllot', { read: ViewContainerRef, static: false })
  payeeAllot: ViewContainerRef;
  /** 未结算完退货单 */
  @ViewChild('unsettled', { read: ViewContainerRef, static: false })
  unsettled: ViewContainerRef;
  /** 票折明细 */
  @ViewChild('discountDtl', { read: ViewContainerRef, static: false })
  discountDtl: ViewContainerRef;

  constructor(
    private _injector: Injector,
    private _flowService: FlowService,
    private _commonService: CommonService,
    private _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe(params => {
      this.record.id = params.id;
    });
  }
  /** 基础信息 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '业务员', index: 'customer.name', render: 'customer' },
    { title: '推广人', index: 'promoter.name', render: 'promoter' },
    { title: '配送公司', index: 'company.name', render: 'company' },
    { title: '区域经理', index: 'creator.name', render: 'creator' },
    { title: '流向借支', index: 'is_jz', render: 'is_jz' },
    { title: '费用形式', index: 'fy_type_name', render: 'fy_type' },
    { title: '付款原因', index: 'pay_reason' },
    { title: '杂费', index: 'fee_zdzf', render: 'fee_zdzf' },
    { title: '备注', index: 'memo' },
    { title: '创建日期', index: 'created_at' },
    { title: '更新日期', index: 'updated_at' },
  ];
  /** 费用信息 */
  costColumns: SVColumn[] = [
    { title: '本单金额', index: 'js_total', render: 'jsTotal' },
    { title: '补充金额', index: 'bc_amount' },
    {
      title: '可付历史尾款',
      index: 'payable_history_total',
      render: 'payable_history_total',
    },
    { title: '历史JSL票折', index: 'history_jsl_discount' },
    { title: '管理费', index: 'fee_gl' },
    { title: '最终金额', index: 'summary_total' },
    { title: '取整金额', index: 'round_total' },
    { title: '本单JSL票折', index: 'jsl_discount' },
    // { title: '差异金额', index: 'diff_amount' },
    { title: '共付金额', index: 'pay_total' },
    { title: '本单尾款', index: 'rest_total' },
    // { title: '差异金额是否贴票', index: 'rest_ticket', render: 'rest_ticket' },
    // { title: '票后金额', index: 'ticket_rest_amount' },
    { title: '本单入账尾款', index: 'entry_rest_total' },
  ];

  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];

  /** 最后修改人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'updater.id' },
    { title: '姓名', index: 'updater.name' },
    { title: '部门', index: 'updater.dept_name' },
  ];

  /**
   * 获取审批流数据
   */
  fetchFlowData(): void {
    /** 审批流->如果有审批数据才请求: status 0/1/2  未发起/审批中/办理完 */
    if (
      deepGet(this.i, '_flow.status') != 0 &&
      deepGet(this.i, '_flow.record_id') != null
    ) {
      this._flowService
        .flowCheckData({ flow_id: 2, model_id: this.record.id })
        .subscribe(res => {
          if (res.code === 0) {
            this.flowData = Object.assign(res.data, { billData: this.i });
          }
        });
    }
  }

  ngOnInit(): void {
    this.initHttpRequest(0, () => {
      this.fetchFlowData();
    });
  }

  ngOnDestroy(): void {
    if (this.payeeDetailInstance) {
      this.payeeDetailInstance.destroy();
    }
    if (this.detailInstance) {
      this.detailInstance.destroy();
    }
    if (this.payeeAllotInstance) {
      this.payeeAllotInstance.destroy();
    }
    if (this.unsettledInstance) {
      this.unsettledInstance.destroy();
    }
    if (this.discountDtlInstance) {
      this.discountDtlInstance.destroy();
    }
  }

  /**
   * 审批成功回调
   * @param {'check' | 'retreat'} str 可选
   */
  flowCheck(): void {
    this.refresh();
    this.dataSend.notify('settlementRes');
  }

  /**
   * 发起流程
   */
  startFlow(): void {
    this._flowService
      .startFlow({ flow_id: 2, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
          this.dataSend.notify('settlementRes');
        }
      });
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
    this.dataSend.notify('settlementRes');
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(
        SettlementApplyListEditComponent,
        { record: this.record },
        { size: 'md' },
      )
      .subscribe(bool => {
        if (bool) {
          this.refresh();
          this.dataSend.notify('settlementRes');
        }
      });
  }

  /** 编辑基础信息JS */
  basicEditJS(e): void {
    e.stopPropagation();
    this.modal
      .create(
        SettlementApplyListEditComponent,
        { record: this.record, isEditJS: true },
        { size: 'md' },
      )
      .subscribe(bool => {
        if (bool) {
          this.refresh();
          this.dataSend.notify('settlementRes');
        }
      });
  }

  /** 分配金额 */
  allottedAmount(): void {
    this._settlementApplyService.allocate([this.i.id]).subscribe(res => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }

  /** 关联收款人 */
  relevancePayee(): void {
    this.modal
      .create(
        SettlementApplyEditComponent,
        { i: {}, settementId: this.i.id },
        { size: 'md' },
      )
      .subscribe(() => this.refresh());
  }

  /** 基础信息点击回调 */
  develop(): void {
    this.isCostShow = !this.isCostShow;
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = this.flowData = null;
    this.initHttpRequest(0, () => {
      this.fetchFlowData();
    });
  }

  /** 上一条 */
  prev(): void {
    this._commonService
      .onPage(`/settlement/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.prev) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `结算单(${res.data.prev})(两票制)`;
            }
          });
          this.record.id = res.data.prev;
          this.refresh();
        }
      });
  }

  /** 下一条 */
  next(): void {
    this._commonService
      .onPage(`/settlement/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.next) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `结算单(${res.data.next})(两票制)`;
            }
          });
          this.record.id = res.data.next;
          this.refresh();
        }
      });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(id?: number, callback?: Function): Promise<any> {
    this.updatedUrlParams(`/settlement/apply/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `结算单(${this.record.id})(两票制)`;
    }
    this.exportParams.settlement_id = this.record.id;
    // 查看
    this.i = await this._settlementApplyService
      .view(this.record.id)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          if (this.payeeDtl && this.payeeDtl.get(0) == null) {
            this.payeeDetailInstance = this.payeeDtl.createComponent(
              this.factoryResolver.resolveComponentFactory(
                SettlementApplyPayeeDetailListComponent,
              ),
            );
            this.payeeDetailInstance.instance.record = res.data;
            this.payeeDetailInstance.instance.listQueryParams = this.payeeDetailInstance.instance.STConfig.req.params = {
              settlement_id: this.record.id,
            };
          }
          if (this.detail && this.detail.get(0) == null) {
            this.detailInstance = this.detail.createComponent(
              this.factoryResolver.resolveComponentFactory(
                SettlementApplyApplyDetailComponent,
              ),
            );
            this.detailInstance.instance.record = res.data;
            this.detailInstance.instance.listQueryParams = this.detailInstance.instance.STConfig.req.params = {
              settlement_id: this.record.id,
            };
            this.detailInstance.instance.onUpdateChange.subscribe(() => {
              this.discountDtlInstance.instance.st.reload();
              this.initHttpRequest();
              this.dataSend.notify('settlementRes');
            });
          }
          if (this.payeeAllot && this.payeeAllot.get(0) == null) {
            this.payeeAllotInstance = this.payeeAllot.createComponent(
              this.factoryResolver.resolveComponentFactory(
                SettlementApplyApplyPayeeAllotComponent,
              ),
            );
            this.payeeAllotInstance.instance.record = res.data;
            this.payeeAllotInstance.instance.listQueryParams = this.payeeAllotInstance.instance.STConfig.req.params = {
              settlement_id: this.record.id,
            };
          }
          if (this.unsettled && this.unsettled.get(0) == null) {
            this.unsettledInstance = this.unsettled.createComponent(
              this.factoryResolver.resolveComponentFactory(
                SettlementApplyApplyUnsettledComponent,
              ),
            );
            this.unsettledInstance.instance.record = res.data;
            this.unsettledInstance.instance.listQueryParams = this.unsettledInstance.instance.STConfig.req.params = {
              settlement_id: this.record.id,
            };
          }
          if (this.discountDtl && this.discountDtl.get(0) == null) {
            this.discountDtlInstance = this.discountDtl.createComponent(
              this.factoryResolver.resolveComponentFactory(
                DiscountSumDetailListComponent,
              ),
            );
            this.discountDtlInstance.instance.listQueryParams = this.discountDtlInstance.instance.STConfig.req.params = {
              type: 3,
              data_id: this.record.id,
            };
            this.discountDtlInstance.instance.isHideTopTool = false;
            this.discountDtlInstance.instance.onUpdateChange.subscribe(() => {
              this.initHttpRequest();
              this.dataSend.notify('settlementRes');
            });
          }
        }, 1);
        return res.data;
      })
      .catch(error => console.error(error));

    if (typeof callback === 'function') {
      callback();
    }
  }

  /**查看可付历史尾款 */
  checkPayableAmount(item: any): void {
    if (item.rest_history_total > 0) {
    // 体现同部门、业务员、配送公司的未核销数据明细
    this.router.navigateByUrl(
      `/settlement/rest?promoter_id=${item.promoter_id}&sys_company_id=${item.sys_company.id}&dept_id=${item.creator.dept_id}`,
    );
    }
  }
}
