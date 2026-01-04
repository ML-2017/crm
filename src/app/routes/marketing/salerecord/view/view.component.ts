import {
  Component,
  OnInit,
  Injector,
  ViewChild,
  ViewContainerRef,
  ComponentRef,
} from '@angular/core';
import { CommonService } from '../../../../service/common.service';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { FlowService } from '../../../../service/flow.service';
import { STColumn, STData, STComponent } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { deepGet } from '@delon/util';
import { NzModalService } from 'ng-zorro-antd';
import { pickBy, isNull } from 'lodash';
import { MarketingSalerecordEditComponent } from '../edit/edit.component';
import { MarketingSalerecordDetailEditComponent } from '../detail-edit/detail-edit.component';
import { MarketingSalerecordPayeeEditComponent } from '../payee-edit/payee-edit.component';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { MarketingSalerecordAgreementEditComponent } from '../agreement-edit/agreement-edit.component';
import { MarketingSalerecordDetailListComponent } from '../detail-list/detail-list.component';
import { MarketingSalerecordPartnerEditComponent } from '../partner-edit/partner-edit.component';
import { MarketingSalerecordQuerySalerecordPayeeComponent } from '../query-salerecord-payee/query-salerecord-payee.component';
import { MarketingSalerecordPromoterChangeListComponent } from '../promoter-change-list/promoter-change-list.component';
import { MarketingSalerecordPromoterNamesListComponent } from '../promoter-names-list/promoter-names-list.component';
import { MarketingSalerecordPromoterMobilesListComponent } from '../promoter-mobiles-list/promoter-mobiles-list.component';
import { MarketingSalerecordPromoterOperationListComponent } from '../promoter-operation-list/promoter-operation-list.component';
// 新增收款人重复数据PX
import { MarketingSalerecordPromoterPayeeListComponent } from '../promoter-payee-list/promoter-payee-list.component';

@Component({
  selector: 'app-marketing-salerecord-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.component.less'],
})
export class MarketingSalerecordViewComponent extends ViewBasis
  implements OnInit {
  record: any = {};
  i: any;
  detail: ComponentRef<MarketingSalerecordDetailListComponent>;
  payee: any;
  deepGet: (
    obj: any,
    path: string | string[] | null | undefined,
  ) => any = deepGet;
  /** 当前标签序列号 */
  tabsIndex: number = 0;
  /** 审批流数据 */
  flowData: Flows;
  /** 变更项是否显示 */
  isChangeVisible: boolean = false;

  @ViewChild('st', { read: ViewContainerRef, static: false })
  dtl: ViewContainerRef;
  @ViewChild('payee_st', { static: false }) payee_st: STComponent;

  constructor(
    private _injector: Injector,
    private _flowService: FlowService,
    private _commonService: CommonService,
    private _saleRecordService: SaleRecordService,
    private _modalService: NzModalService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe(params => {
      this.record.id = params.id;
    });
  }

  /** 基础信息 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '部门', index: 'dept.name' },
    { title: '推广人', index: 'promoter.name', render: 'promoter' },
    { title: '业务员', index: 'customer_name', render: 'customer' },
    { title: '省份', index: 'province.name', render: 'province' },
    { title: '地区', index: 'city.name', render: 'city' },
    { title: '老客户', index: 'is_old', render: 'is_old' },
    { title: '是否需流向', index: 'need_flow', render: 'need_flow' },
    {
      title: '客户类型',
      index: 'customer_type_name',
      render: 'customer_type_name',
    },
    {
      title: '客户模式',
      index: 'customer_pattern_name',
      render: 'customer_pattern_name',
    },
    { title: '销售级别', index: 'sale_level_name', render: 'sale_level_name' },
    { title: '备案日期', index: 'record_date', render: 'record_date' },
    { title: '区域经理', index: 'creator.name' },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: '创建日期', index: 'created_at' },
    { title: '更新日期', index: 'updated_at' },
  ];
  /** 收款人 */
  payeeColumns: STColumn[] = [
    // { title: 'ID', sort: {default: 'descend'}, index: 'id', width: '100px' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      render: 'id',
      width: '60px',
      fixed: 'left',
    },
    { title: '收款人名', index: 'name', render: 'name', width: '100px' },
    { title: '审批时间', index: 'promoter_cmaf.app_date' },
    { title: '资质认定推广人', index: 'promoter_cmaf.promoter_name' },
    { title: '是否公司', index: 'is_company', type: 'yn', yn: { truth: 1 } },
    { title: '类型', index: 'type_name' },
    { title: '开户所在地', render: 'district' },
    {
      title: '开户行',
      index: 'bank_deposit',
      render: 'bank_deposit',
      width: '200px',
    },
    {
      title: '银行账号',
      index: 'bank_account',
      render: 'bank_account',
      width: '200px',
    },
    {
      title: '身份证号',
      index: 'id_card_no',
      render: 'id_card_no',
      width: '180px',
    },
    {
      title: '联系电话',
      index: 'mobile',
      render: 'mobile',
      width: '120px',
    },
    { title: '资质认定备注', index: 'promoter_cmaf.remarks' },
    { title: '备注', index: 'memo', render: 'memo', width: '160px' },
    {
      title: {
        text: '操作',
        optionalHelp:
          '【收款人匹配按钮】小括号数字为【开户所在地+是否公司】为是的备案表中收款公司有几家',
      },
      width: '100px',
      fixed: 'right',

      buttons: [
        {
          text: '编辑',
          click: record => {
            this.modal
              .create(
                MarketingSalerecordPayeeEditComponent,
                {
                  record,
                  sale_record_id: this.record.id,
                },
                { size: 'md' },
              )
              .subscribe(bool => {
                if (bool) {
                  this.payee_st.reload();
                }
              });
          },
        },
        {
          text: () => `<span class="red">删除</span>`,
          type: 'del',
          pop: true,
          iif: item => item._auth && item._auth.delete,
          click: item => {
            this._saleRecordService.removePayee([item.id]).subscribe(res => {
              if (res.code === 0) {
                this.payee_st.reload();
              }
            });
          },
        },
        {
          text: record => `开户地统计(${record.region_count})`,
          iif: item => item.is_company,
          click: record => {
            this.modal
              .createStatic(
                MarketingSalerecordQuerySalerecordPayeeComponent,
                {
                  record,
                  listQueryParams: pickBy(
                    {
                      is_company: record.is_company,
                      'region[]': record.district_id
                        ? [
                          record.province_id,
                          record.city_id,
                          record.district_id,
                        ]
                        : null,
                    },
                    v => !isNull(v),
                  ),
                },
                { size: 'lg' },
              )
              .subscribe();
          },
        },
      ],
    },
  ];
  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];
  /** 最后修改人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];

  ngOnInit(): void {
    this.STConfig.rowClassName = (record: STData, index) => {
      if (index % 2 === 0) {
        return deepGet(record._change, 'new') == 1
          ? deepGet(record, 'status') == 0
            ? 'disabled-tr-row new'
            : 'new'
          : deepGet(record, 'status') == 0
            ? 'disabled-tr-row'
            : '';
      } else {
        return deepGet(record._change, 'new') == 1
          ? deepGet(record, 'status') == 0
            ? 'disabled-tr-row new even'
            : 'new even'
          : deepGet(record, 'status') == 0
            ? 'disabled-tr-row even'
            : 'even';
      }
    };
    this.initHttpRequest();
  }

  /**
   * 审批成功回调
   * @param {'check' | 'retreat'} str 可选
   */
  flowCheck(): void {
    this.initHttpRequest();
  }

  /**
   * 发起流程
   */
  startFlow(): void {
    this._flowService
      .startFlow({ flow_id: 1, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
        }
      });
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(
        MarketingSalerecordEditComponent,
        {
          record: this.record,
          readOnlys: !this.i._flow
            ? [
              'sys_company_id',
              'customer_id',
              'specific_customer',
              'customer_name',
            ]
            : [],
        },
        { size: 'md' },
      )
      .subscribe(bool => {
        if (bool) {
          this.refresh();
        }
      });
  }

  /** 批量修改协议 */
  editAgreement(): void {
    this.modal
      .createStatic(
        MarketingSalerecordAgreementEditComponent,
        {
          i: { id: 0 },
          dtls: this.detail.instance.selectedRows,
        },
        { size: 'md' },
      )
      .subscribe(() => this.detail.instance.reload());
  }

  /** 新增细单 */
  addDetail(): void {
    this.modal
      .createStatic(
        MarketingSalerecordDetailEditComponent,
        { i: { id: 0 }, masterRecord: this.i },
        { size: 'md' },
      )
      .subscribe(bool => {
        this.detail.instance.reload();
      });
  }

  /** 绑定合伙人 */
  bindingPartner(): void {
    this.modal
      .createStatic(
        MarketingSalerecordPartnerEditComponent,
        {
          i: {
            terminalIds: this.detail.instance.queryTerminalSelected(),
          },
        },
        { size: 440 },
      )
      .subscribe(() => {
        this.detail.instance.reload();
        this.detail.instance.allTerminalSelected = false;
        this.detail.instance.indeterminate = false;
      });
  }

  /**
   * 新增收款人
   */
  addPayee(): void {
    this.modal
      .createStatic(
        MarketingSalerecordPayeeEditComponent,
        {
          i: {
            id: 0,
            name: '',
            id_card_no: '',
            mobile: ''
          },
          record: {
            sale_record_id: this.record.id,
            name: this.i.promoter.name,
            id_card_no: this.i.promoter.id_card,
            mobile: this.i.promoter_mobile
          },
        },
        { size: 700 },
      )
      .subscribe(bool => {
        if (bool) {
          this.tabsIndex = 1;
          this.payee_st.reload();
        }
      });
  }

  /** 合并细单 */
  mergeDtl(): void {
    const ids: number[] = this.detail.instance.getRowCheckIds();
    this._saleRecordService.mergeDtl(ids).subscribe(res => {
      if (res.code === 0) {
        this.detail.instance.reload();
      }
    });
  }

  /** 查看变更项 */
  viewChange(): void {
    this.isChangeVisible = !this.isChangeVisible;
    this.detail.instance.isChangeVisible = !this.detail.instance
      .isChangeVisible;
  }

  /** PX查看重复数据 */
  checkRepetitionData(data): void {
    this.modal
      .createStatic(
        MarketingSalerecordPromoterPayeeListComponent,
        { main: data },
        { size: 1000 },
      )
      .subscribe();
  }
  /** 推广人变动数据 */
  promoterChange(data): void {
    this.modal
      .createStatic(
        MarketingSalerecordPromoterChangeListComponent,
        { main: data },
        { size: 1200 },
      )
      .subscribe();
  }
  /** 推广人重名数据 */
  promoterDuplicateName(data): void {
    this.modal
      .createStatic(
        MarketingSalerecordPromoterNamesListComponent,
        { main: data },
        { size: 1000 },
      )
      .subscribe();
  }

  /** 推广人重号数据 */
  promoterMobileChange(data): void {
    if (data.repeat_info.have_repeat_mobile == 1) {
      this.modal
        .createStatic(
          MarketingSalerecordPromoterMobilesListComponent,
          { main: data },
          { size: 1000 },
        )
        .subscribe();
    } else {
      this.modal
        .createStatic(
          MarketingSalerecordPromoterOperationListComponent,
          { main: data },
          { size: 1000 },
        )
        .subscribe();
    }
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = this.flowData = null;
    this.viewChange()
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    this._commonService
      .onPage(`/sale_record/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.prev) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `备案申请(${res.data.prev})`;
            }
          });
          this.i = null;
          this.record.id = res.data.prev;
          this.refresh();
        }
      });
  }

  /** 下一条 */
  next(): void {
    this._commonService
      .onPage(`/sale_record/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.next) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `备案申请(${res.data.next})`;
            }
          });
          this.i = null;
          this.record.id = res.data.next;
          this.refresh();
        }
      });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    // 通知主列表更新
    this.dataSend.notify('salerecordRes');
    this.updatedUrlParams(`/marketing/salerecord/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) != -1) {
      this.rts.title = `备案申请(${this.record.id})`;
    }

    this.payee = `/sale_record/payee/list?sale_record_id=${this.record.id}`;
    // 查看
    this.i = await this._saleRecordService
      .view(this.record.id)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          if (this.dtl && this.dtl.get(0) == null) {
            this.detail = this.dtl.createComponent(
              this.factoryResolver.resolveComponentFactory(
                MarketingSalerecordDetailListComponent,
              ),
            );
            this.detail.instance.record = res.data;
            this.detail.instance.listQueryParams = {
              sale_record_id: this.record.id,
            };
          }
        }, 1);
        return res.data;
      })
      .catch(error => console.error(error));
    /** 审批流->如果有审批数据才请求: status 0/1/2  未发起/审批中/办理完 */
    if (
      deepGet(this.i, '_flow.status') != 0 &&
      deepGet(this.i, '_flow.record_id') != null
    ) {
      await this._flowService
        .flowCheckData({ flow_id: 1, model_id: this.record.id })
        .subscribe(res => {
          if (res.code === 0) {
            this.flowData = Object.assign(res.data, { billData: this.i });
          }
        });
    }
  }
}
