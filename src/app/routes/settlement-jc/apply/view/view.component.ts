import {
  Component,
  OnInit,
  Injector,
  ViewChild,
  ViewContainerRef,
  ComponentRef,
  OnDestroy,
} from '@angular/core';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { STChange } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { deepGet } from '@delon/util';
import { CommonService } from '../../../../service/common.service';
import { FlowService } from '../../../../service/flow.service';
import { SettlementJcApplyListEditComponent } from '../edit/edit.component';
import { SettlementApplyListEditMoneyComponent } from '../edit-money/edit.component';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { SettlementApplyPayeeDetailListComponent } from '../payee-detail/list.component';
import { SettlementApplyEditComponent } from '../payee-form/payee-form.component';
import { SettlementApplyApplyDetailComponent } from '../apply-detail/list.component';
import { SettlementApplyApplyDetailFhdComponent } from '../apply-detail-fhd/list.component';
import { SettlementApplyPayDetailComponent } from '../pay-detail/list.component';

@Component({
  selector: 'app-settlement-apply-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.component.less'],
})
export class SettlementApplyViewComponent extends ViewBasis
  implements OnInit, OnDestroy {
  exportUrl: string = '/centralized_procurement/settlement/dtl/export';
  exportUrlFhd: string = '/centralized_procurement/settlement/dtl/fhd_export';
  record: any = {};
  i: any;
  payeeUrl = '';
  /** 当前激活的Tab面板的序列号 */
  tabIndex: number = 0;
  isCostShow: boolean = true;
  /**计时器 */
  timer: any = null;
  /** 审批流数据 */
  flowData: Flows;
  /** 付款明细实例 */
  payeeDetailInstance: ComponentRef<SettlementApplyPayeeDetailListComponent>;
  /** 付款明细 */
  @ViewChild('payeeDtl', { read: ViewContainerRef, static: false })
  payeeDtl: ViewContainerRef;
  /** 结算明细流向实例 */
  detailInstance: ComponentRef<SettlementApplyApplyDetailComponent>;
  /** 结算明细流向 */
  @ViewChild('detail', { read: ViewContainerRef, static: false })
  detail: ViewContainerRef;
  /** 结算明细发货单实例 */
  detailFhdInstance: ComponentRef<SettlementApplyApplyDetailFhdComponent>;
  /** 结算明细发货单 */
  @ViewChild('detailFhd', { read: ViewContainerRef, static: false })
  detailFhd: ViewContainerRef;
  /** 付款明细实例 */
  payDetailInstance: ComponentRef<SettlementApplyPayDetailComponent>;
  /** 付款明细 */
  @ViewChild('payDtl', { read: ViewContainerRef, static: false })
  payDtl: ViewContainerRef;
  constructor(
    private _injector: Injector,
    private _flowService: FlowService,
    private _commonService: CommonService,
    private _settlementJcService: SettlementJcService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe(params => {
      this.record.id = params.id;
    });
  }
  /** 基础信息 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '结算申请日期', index: 'apply_date' },
    { title: 'JS类型', index: 'js_type_text' },
    { title: '申请时间', index: 'created_at' },
    { title: '省份', index: 'province.name' },
    { title: '推广人', index: 'promoter.name', render: 'promoter' },
    { title: '保证金', index: 'is_bond_text' },
    { title: '发货方式', index: 'fh_typefh_type', render: 'fh_type' },
    { title: '费用形式', index: 'fy_type', render: 'fy_type' },
    { title: 'JS系数', index: 'js_rat' },
    { title: '区域经理', index: 'creator.name', render: 'creator' },
    { title: '部门', index: 'dept.name', render: 'dept' },
    { title: '备注', index: 'memo' },
  ];
  /** 费用信息 */
  costColumns: SVColumn[] = [
    { title: '本单金额', index: 'money', render: 'money' },
    { title: '补充金额', index: 'supply_money' },
    { title: '扣除金额', index: 'sub_money' },
    {
      title: '可付历史尾款',
      index: 'can_pay_history_retainage',
      render: 'can_pay_history_retainage',
    },
    { title: '最终金额', index: 'final_amount' },
    { title: '付款金额', index: 'payment' },
    { title: '差异金额', index: 'diff_amount' },
    { title: '本单尾款', index: 'retainage' },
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
        .flowCheckData({ flow_id: 23, model_id: this.record.id })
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

  /**
   * 审批成功回调
   * @param {'check' | 'retreat'} str 可选
   */
  flowCheck(): void {
    this.refresh();
    this.dataSend.notify('settlementResJc');
  }

  /**
   * 发起流程
   */
  startFlow(): void {
    this._flowService
      .startFlow({ flow_id: 23, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
          this.dataSend.notify('settlementResJc');
        }
      });
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
    this.dataSend.notify('settlementResJc');
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(
        SettlementJcApplyListEditComponent,
        { record: this.record, have_dtls: this.i._auth.have_dtls },
        { size: 'md' },
      )
      .subscribe(bool => {
        if (bool) {
          this.dataSend.notify('settlementResJc');
          this.refresh();
        }
      });
  }

  /** 编辑基础信息JS */
  basicEditJS(e): void {
    e.stopPropagation();
    this.modal
      .create(
        SettlementApplyListEditMoneyComponent,
        { record: this.i },
        { size: 'md' },
      )
      .subscribe(bool => {
        if (bool) {
          this.refresh();
          this.dataSend.notify('settlementResJc');
        }
      });
  }

  /** 基础信息点击回调 */
  develop(): void {
    this.isCostShow = !this.isCostShow;
  }

  /** 关联收款人 */
  relevancePayee(): void {
    this.modal
      .create(
        SettlementApplyEditComponent,
        {
          i: {},
          stApply: this.payeeDetailInstance.instance.st,
          mainData: this.i,
          settementId: this.i.id,
        },
        { size: 'md' },
      )
      .subscribe(() => this.refresh());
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
      .onPage(`/centralized_procurement/settlement/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.prev) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `结算单(${res.data.prev})(集采)`;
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
      .onPage(`/centralized_procurement/settlement/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.next) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `结算单(${res.data.next})(集采)`;
            }
          });
          this.record.id = res.data.next;
          this.refresh();
        }
      });
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.detailFhdInstance) {
      this.detailFhdInstance.destroy();
    }
    if (this.detailInstance) {
      this.detailInstance.destroy();
    }
    if (this.payeeDetailInstance) {
      this.payeeDetailInstance.destroy();
    }
    if (this.payDetailInstance) {
      this.payDetailInstance.destroy();
    }
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(id?: number, callback?: Function): Promise<any> {
    this.updatedUrlParams(`/settlement-jc/apply/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `结算单(${this.record.id})(集采)`;
    }
    this.exportParams.settlement_id = this.record.id;
    // 查看
    this.i = await this._settlementJcService
      .settlementView(this.record.id)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          // 收款人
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
          //细单-流向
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
              this.initHttpRequest();
              this.dataSend.notify('settlementResJc');
            });
          }
          //细单-发货单
          if (this.detailFhd && this.detailFhd.get(0) == null) {
            this.detailFhdInstance = this.detailFhd.createComponent(
              this.factoryResolver.resolveComponentFactory(
                SettlementApplyApplyDetailFhdComponent,
              ),
            );
            this.detailFhdInstance.instance.record = res.data;
            this.detailFhdInstance.instance.listQueryParams = this.detailFhdInstance.instance.STConfig.req.params = {
              centralized_procurement_settlement_id: this.record.id,
            };
            this.detailFhdInstance.instance.onUpdateChange.subscribe(() => {
              this.initHttpRequest();
              this.dataSend.notify('settlementResJc');
            });
          }
          // 付款明细
          if (this.payDtl && this.payDtl.get(0) == null) {
            this.payDetailInstance = this.payDtl.createComponent(
              this.factoryResolver.resolveComponentFactory(
                SettlementApplyPayDetailComponent,
              ),
            );
            this.payDetailInstance.instance.record = res.data;
            this.payDetailInstance.instance.listQueryParams = this.payDetailInstance.instance.STConfig.req.params = {
              settlement_id: this.record.id,
            };
          }
          //判断计算状态
          if (res.data.is_calc === 1) {
            this.timer = setInterval(() => {
              this._settlementJcService
                .settlementView(this.record.id)
                .subscribe(res => {
                  if (res.code === 0) {
                    if (res.data.is_calc !== 1) {
                      clearInterval(this.timer);
                      this.refresh();
                    }
                  }
                });
            }, 10000);
          }
        }, 1);
        return res.data;
      })
      .catch(error => console.error(error));

    if (typeof callback === 'function') {
      callback();
    }
  }
}
