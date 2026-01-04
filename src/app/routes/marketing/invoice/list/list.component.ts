import {
  Component,
  OnInit,
  ViewChild,
  Injector,
  TemplateRef,
} from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { sum } from 'lodash';
import store from 'store';
import { ACLService } from '@delon/acl';
import { NzModalService } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { UFService } from '../../../../service/uf.service';
import { MarketingInvoiceHxComponent } from '../hx/hx.component';
import { MarketingInvoiceCloseRecordComponent } from '../close-record/close-record.component';
import { MarketingInvoiceHxRecordComponent } from '../hx-record/hx-record.component';
import { MarketingInvoiceCloseQuantityComponent } from '../close-quantity/close-quantity.component';
import { HKHXService } from '../../../../service/hkhx.service';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { MarketingInvoiceGenerateFhdComponent } from '../generate-fhd/generate-fhd.component';
import { MarketingInvoiceValueAdjustComponent } from '../value-adjust/value-adjust.component';
import { MarketingInvoiceValueAdjustListComponent } from '../value-adjust-list/value-adjust-list.component';
import { MarketingInvoiceEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { MarketingInvoiceReceiptListComponent } from '../receipt-list/receipt-list.component';
import { MarketingInvoiceBorrowTicketComponent } from '../borrow-ticket/borrow-ticket.component';
import { selectTableConfig } from '../../../../shared/components/select-table/select-table.config';
import { ContentComponent } from '../../../../shared/components/select-table/content/content';
import { MarketingInvoiceJzpzGenerateComponent } from '../jzpz-generate/jzpz-generate.component';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
import { MarketingSalereqDispatchListComponent } from '../../salereq/dispatch-list/dispatch-list.component';

@Component({
  selector: 'app-marketing-invoice-list',
  templateUrl: './list.component.html',
  providers: [FullSpinService],
  styleUrls: ['./list.component.less'],
})
export class MarketingInvoiceListComponent extends TableBasis
  implements OnInit {
  url: string = `/uf/sync/fhd/list`;
  exportUrl: string = '/uf/sync/fhd/export';
  sale_request_id: number;
  sale_request_type: number;
  /** 导出栏目配置 */
  exportColumns: STColumn[] = [];
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  @ViewChild('colseTpl', { static: true }) colseTpl: TemplateRef<{}>;
  searchSchema: SFSchema = {
    properties: {
      cdlno: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请输入发货单号' },
      },
      sale_request_id: {
        type: 'string',
        title: '手写单号',
        ui: { placeholder: '请输入手写单号' },
      },
      ccusname: {
        type: 'string',
        title: '单位名称',
        ui: { placeholder: '请输入单位名称' },
      },
      cpersonname: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' },
      },
      'dept_ids[]': {
        type: 'string',
        title: '销售部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择销售部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: { height: '50vh', 'overflow-y': 'auto' },
        },
      },
      cmemo: {
        type: 'string',
        title: '备注',
        ui: { placeholder: '请输入备注' },
      },
      payment_type: {
        type: 'string',
        title: '付款方式',
        enum: this.cacheService.getNone('ddl')['SALE_REQ.PAYMENT_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择付款方式',
        },
      },
      cinvcode: {
        type: 'string',
        title: '货品编码',
        ui: { placeholder: '请输入货品编码' },
      },
      cinvname: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      cinvstd: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' },
      },
      cbatch: {
        type: 'string',
        title: '批号',
        ui: { placeholder: '请输入批号' },
      },
      s_batch: {
        type: 'string',
        title: '小号',
        ui: { placeholder: '请输入小号' },
      },
      invoice_no: {
        type: 'string',
        title: '发票号',
        ui: { placeholder: '请输入发票号' },
      },
      hxw: {
        type: 'string',
        title: '核销完',
        enum: [
          { label: '全部', value: null },
          { label: '核销完', value: 1 },
          { label: '未核销完', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择' },
      },
      jsw: {
        type: 'string',
        title: 'JS完',
        enum: [
          { label: '全部', value: 0 },
          { label: 'JS完', value: 1 },
          { label: '未JS完', value: 2 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择' },
      },
      ddate_from: {
        type: 'string',
        title: '发货日期',
        ui: { widget: 'date', end: 'ddate_to' },
      },
      ddate_to: {
        type: 'string',
        title: '发货日期',
        ui: { widget: 'date', end: 'ddate_to' },
      },
      cdlno_from: {
        type: 'string',
        title: '发货单号起',
        ui: { placeholder: '请填写发货单号起' },
      },
      cdlno_to: {
        type: 'string',
        title: '发货单号止',
        ui: { placeholder: '请填写发货单号止' },
      },
      agreement_type: {
        type: 'string',
        title: '协议类型',
        enum: this.cacheService.getNone('ddl')['AGREEMENT.TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择协议类型',
        },
      },
      id: {
        type: 'string',
        title: '发货单ID',
        ui: { placeholder: '请输入发货单ID' },
      },
    },
  };
  columns: STColumn[] = [
    {
      title: 'ID',
      index: 'id',
      type: 'checkbox',
      width: '46px',
      fixed: 'left',
    },
    {
      title: 'ID',
      index: 'id',
      width: '60px',
      fixed: 'left',
    },
    {
      title: '所属公司',
      index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('companies'),
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    {
      title: '状态',
      index: 'status',
      type: 'tag',
      tag: {
        1: { text: '正常', color: 'green' },
        0: { text: '系统关闭', color: 'red' },
        '-1': { text: '手动关闭', color: 'red' },
      },
      filter: {
        menus: [
          { text: '正常', value: 1 },
          { text: '系统关闭', value: 0 },
          { text: '手动关闭', value: -1 },
        ],
        multiple: false,
      },
    },
    { title: 'ERPID', index: 'autoid' },
    { title: '经办人', index: 'cstname' },
    {
      title: '发货日期',
      sort: { default: 'ascend' },
      type: 'date',
      index: 'ddate',
      dateFormat: 'YYYY-MM-DD',
    },
    { title: '发货单号', sort: true, index: 'cdlcode' },
    { title: '手写单号', index: 'sale_request_id' },
    { title: '协议', index: 'agreement', render: 'agreement' },
    { title: '单位名称', index: 'company', render: 'company' },
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '销售部门', index: 'dept', render: 'dept' },
    { title: '是否随货同行', index: 'invoice_follow' },
    { title: '备注', index: 'cmemo' },
    { title: '付款方式', index: 'payment_type_name' },
    { title: '仓库编码', index: 'cwhcode' },
    { title: '仓库名称', index: 'cwhname' },
    { title: '货品编码', index: 'cinvcode' },
    { title: '货品名称', index: 'cinvname' },
    { title: '货品规格', index: 'cinvstd' },
    { title: '单位', index: 'cinvm_unit' },
    {
      title: '数量',
      sort: true,
      index: 'iquantity',
      key: 'iquantity',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '赠送数量',
      sort: true,
      index: 'zssl',
      key: 'zssl',
      statistical: { type: 'sum', currency: false },
    },
    { title: '报价', sort: true, index: 'iquotedprice' },
    { title: '含税单价', sort: true, index: 'itaxunitprice', },
    {
      title: '一级含税价', index: 'history_price',
      acl: {
        ability: [
          'fhd.show_history_price'
        ],
      },
    },
    { title: '批号', index: 'cbatch' },
    {
      title: '小号',
      index: 's_batch',
      render: 's_batch',
      acl: {
        ability: ['fhd.trumpet'],
      },
    },
    {
      title: '无税金额',
      index: 'imoney',
      key: 'imoney',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '税额',
      index: 'itax',
      key: 'itax',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '核销完',
      index: 'hxw',
      type: 'yn',
      yn: { truth: 1 },
      filter: {
        menus: [
          { text: '已核销', value: 1 },
          { text: '未核销', value: 0, checked: true },
        ],
        multiple: false,
      },
    },
    {
      title: '价税合计',
      index: 'isum',
      key: 'isum',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '折扣额',
      index: 'idiscount',
      key: 'idiscount',
      statistical: { type: 'sum', currency: false },
    },
    { title: '发票号', index: 'invoice_no', render: 'invoice_no' },
    {
      title: '一级已结',
      className: 'text-right',
      index: 'js_total_1',
      render: 'js_total_1',
      key: 'js_total_1',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '二级已结',
      className: 'text-right',
      index: 'js_total_2',
      render: 'js_total_2',
      key: 'js_total_2',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '核销金额',
      fixed: 'right',
      className: 'text-right',
      index: 'hx_money',
      type: 'number',
      width: '80px',
      format: item =>
        `${item.hx_money ? item.hx_money : 0}/${parseFloat(item.isum)}`,
      key: 'hx_money',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '已结/应结(分值)',
      index: 'settled_score_all/accrued_score_all',
      className: 'text-right',
      fixed: 'right',
      width: '111px',
      format: item => `${item.settled_score_all}/${item.accrued_score_all}`,
      key: 'custom',
      statistical: {
        type: values => {
          const settledS = values.map(m => parseFloat(String(m).split('/')[0])),
            accruedS = values.map(m => parseFloat(String(m).split('/')[1]));
          return {
            value: `${sum(settledS)}/${sum(accruedS).toFixed(2)}` as any,
          };
        },
        currency: false,
      },
    },
    {
      title: '期初已结分值',
      index: 'qc_settled_score',
      className: 'text-right',
      key: 'qc_settled_score',
      statistical: { type: 'sum', currency: false },
      fixed: (() => {
        return store.get('currentRole').name == 'xsjl' ? '' : 'right';
      })() as any,
      width: '96px',
    },
    {
      title: '流向数量',
      index: 'flow_quantity',
      className: 'text-right',
      fixed: (() => {
        return store.get('currentRole').name == 'xsjl' ? '' : 'right';
      })() as any,
      width: '70px',
      key: 'flow_quantity',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '关闭数量',
      index: 'close_quantity',
      className: 'text-right',
      fixed: (() => {
        return store.get('currentRole').name == 'xsjl' ? '' : 'right';
      })() as any,
      width: '70px',
      key: 'close_quantity',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '借支数量/金额',
      fixed: (() => {
        return store.get('currentRole').name == 'xsjl' ? '' : 'right';
      })() as any,
      width: '110px',
      type: 'link',
      format: record => {
        return `${record.ticket_discount_quantity}/${record.ticket_discount_amount}`;
      },
      click: record => {
        this.modal
          .createStatic(
            MarketingInvoiceBorrowTicketComponent,
            {
              record,
              url: `/uf/sync/fhd/drug-flow-borrow/index?sys_company_id=${record.sys_company.id}&fhd_autoid=${record.autoid}`,
            },
            {
              size: 1400,
            },
          )
          .subscribe();
      },
    },
    {
      title: '操作',
      fixed: 'right',
      width: '140px',
      className: 'invoice-action',
      acl: {
        ability: [
          'fhd.hkhx',
          'fhd.sbatch',
          'fhd.invoice',
          'fhd.close',
          'hkhx.index',
        ],
      },
      buttons: [
        {
          acl: {
            ability: ['fhd.edit'],
          },
          text: '编辑',
          click: record => {
            this.modal
              .createStatic(
                MarketingInvoiceEditComponent,
                { record },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          iif: item =>
            item._auth.hx &&
            this.deepGet(item, 'sale_request.flow_status') === 43,
          text: item => {
            return item.hxw == 1 ? '已核销' : '核销';
          },
          type: 'static',
          iifBehavior: 'disabled',
          click: record => {
            this.modal
              .createStatic(
                MarketingInvoiceHxComponent,
                { record },
                { size: 1100, includeTabs: true },
              )
              .subscribe(() => this.reload());
          },
        },

        {
          text: '更多',
          iif: item => {
            return this.deepGet(item, 'sale_request.flow_status') === 43;
          },
          children: [
            {
              iif: item =>
                item._auth.sbatch &&
                this.deepGet(item, 'sale_request.flow_status') === 43,
              text: '同步小号',
              pop: {
                title: '确认同步批号小号吗?',
              },
              click: (item: any) => {
                this.fullSpinService.createOpen();
                this._ufservice.fhdSyncBatch([item.id]).subscribe(
                  res => {
                    if (res.code === 0) {
                      this.reload();
                      // 发送事件通知
                      this.dataSend.notify('fhdSyncBatch');
                    }
                  },
                  () => {
                    this.fullSpinService.close();
                  },
                  () => {
                    this.fullSpinService.close();
                  },
                );
              },
            },
            {
              iif: item => item._auth.make_jz,
              text: '生成借支流向',
              click: (item: any) => {
                this.modal
                  .createStatic(
                    MarketingInvoiceGenerateFhdComponent,
                    { record: item },
                    { size: 'sm' },
                  )
                  .subscribe(() => this.reload());
              },
            },
            {
              iif: item => item._auth.invoice,
              text: '同步发票号',
              pop: {
                title: '确认同步发票号吗?',
              },
              click: (item: any) => {
                this.fullSpinService.createOpen();
                this._ufservice.fhdSyncInvoice([item.id]).subscribe(
                  res => {
                    if (res.code === 0) {
                      this.reload();
                    }
                  },
                  () => {
                    this.fullSpinService.close();
                  },
                  () => {
                    this.fullSpinService.close();
                  },
                );
              },
            },
            {
              iif: item => item._auth.close,
              text: '关闭数量',
              click: record => {
                this.modal
                  .createStatic(
                    MarketingInvoiceCloseQuantityComponent,
                    { record },
                    { size: 400 },
                  )
                  .subscribe(() => this.reload());
              },
            },
            {
              iif: item => item._auth.close,
              text: '关闭记录',
              click: record => {
                this.modal
                  .createStatic(
                    MarketingInvoiceCloseRecordComponent,
                    {
                      record,
                      fhdList: this.st,
                    },
                    { size: 800 },
                  )
                  .subscribe();
              },
            },
            {
              text: '分值调整',
              click: record => {
                this.modal
                  .createStatic(
                    MarketingInvoiceValueAdjustComponent,
                    {
                      i: { id: 0 },
                      listRecord: record,
                    },
                    { size: 800 },
                  )
                  .subscribe(() => this.reload());
              },
            },
            {
              text: '分值记录',
              click: record => {
                this.modal
                  .createStatic(
                    MarketingInvoiceValueAdjustListComponent,
                    {
                      record,
                      fhdList: this.st,
                    },
                    { size: 800 },
                  )
                  .subscribe(() => this.reload());
              },
            },
            {
              text: '核销记录',
              click: record => {
                this.modal
                  .createStatic(
                    MarketingInvoiceHxRecordComponent,
                    {
                      record,
                      parent_st: this.st,
                    },
                    { size: 1200 },
                  )
                  .subscribe();
              },
            },
            {
              text: '生成借支票折',
              click: record => {
                this.modal
                  .createStatic(
                    ContentComponent,
                    {
                      url: `/drug_flow/formal/fhd_select?sys_company_id=${record.sys_company.id}&auto_id=${record.autoid}`,
                      modalSize: 1200,
                      filterName: 'id',
                      checkboxTagPath: 'id',
                      scroll: { x: '2000px' },
                      isShowSearch: true,
                      tableConfig: selectTableConfig.table,
                      tableColumn: [
                        {
                          title: 'ID',
                          index: 'id',
                          type: 'checkbox',
                          fixed: 'left',
                          width: '31px',
                        },
                        {
                          title: '区域经理',
                          index: 'creator_name',
                          fixed: 'left',
                        },
                        { title: '部门名称', index: 'dept_name' },
                        { title: '业务员', index: 'customer_name' },
                        { title: '省份', index: 'province_name' },
                        { title: '城市', index: 'city_name' },
                        { title: '流向', index: 'flow_type_name' },
                        { title: '商业配送公司', index: 'company_name' },
                        { title: '配送日期', index: 'delivery_date' },
                        { title: '终端名称', index: 'terminal_name' },
                        { title: '货品ID', index: 'goods_id' },
                        { title: '货品名称', index: 'goods_name' },
                        { title: '货品规格', index: 'goods_type' },
                        { title: '货品批号', index: 'goods_package' },
                        { title: '流向数量', index: 'quantity' },
                        { title: '销售申请单号', index: 'sale_request_id' },
                      ],
                      showTags: [
                        { title: 'ID', index: 'id', type: 'checkbox' },
                        { title: '区域经理', index: 'creator_name' },
                        { title: '部门名称', index: 'dept_name' },
                      ],
                      beforeConfirm: (rows, instance) => {
                        if (rows.length > 0) {
                          instance.destroyModalInstance();
                          //借支票折生成
                          this.modal
                            .createStatic(
                              MarketingInvoiceJzpzGenerateComponent,
                              { rows: rows, fhd_id: record.id, },
                              { size: 1200 },
                            )
                            .subscribe(() => this.reload());
                          // let params = {
                          //   drug_flow_formal_ids: rows.map(m => m.id),
                          //   fhd_id: record.id,
                          // };
                          // this._ufservice
                          //   .fhdDrugFlowBorrowGenerate(params)
                          //   .subscribe(res => {
                          //     if (res.code === 0) {
                          //       this.reload();
                          //       instance.destroyModalInstance();
                          //     }
                          //   });

                        } else {
                          this._modalService.info({
                            nzTitle: '提示',
                            nzContent: '<b>请至少选择一项数据</b>',
                            nzBodyStyle: {
                              padding: '20px',
                            },
                          });
                        }
                      },
                    },
                    {
                      size: 1200,
                      modalOptions: {
                        nzTitle: '请选择',
                        nzClassName: 'select-table-modal',
                      },
                    },
                  )
                  .subscribe();
              },
            },
          ],
        },
      ],
    },
  ];

  constructor(
    private _ufservice: UFService,
    private _hkhxService: HKHXService,
    private _injector: Injector,
    private _acl: ACLService,
    private _modalService: NzModalService,
    public fullSpinService: FullSpinService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.defaultSearch(this.searchSchema);
    this.countFiexdW(this.columns);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.autoid || params.delivery_company_id) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        this.columns.forEach(col => {
          if (col.index === 'hxw') {
            col.filter.menus[1].checked = false;
          }
        });
      }
    });

    /** 导出栏目设置 */
    this.columns
      .filter(v => v.index !== 'settled_score_all/accrued_score_all')
      .forEach(item => {
        if (
          item.index != 'company' &&
          item.index != 'operator' &&
          item.index != 'dept'
        ) {
          this.exportColumns.push(item);
        }
        if (item.index === 'hx_money') {
          this.exportColumns.push(
            { title: '已结分值', index: 'settled_score_all' },
            { title: '应结分值', index: 'accrued_score_all' },
          );
        }
        if (item.index === 'company') {
          this.exportColumns.push({
            title: '单位名称',
            index: 'company.name',
          });
        }
        if (item.index === 'operator') {
          this.exportColumns.push({
            title: '业务员',
            index: 'operator.name',
          });
        }
        if (item.index === 'dept') {
          this.exportColumns.push({
            title: '销售部门',
            index: 'dept.name',
          });
        }
      });
  }

  fhdSync(value: string) {
    const ids: number[] = this.getRowCheckIds();
    this.fullSpinService.createOpen();
    switch (value) {
      case 'batch':
        this._ufservice.fhdSyncBatch(ids).subscribe(
          res => {
            if (res.code === 0) {
              this.reload();
            }
          },
          () => {
            this.fullSpinService.close();
          },
          () => {
            this.fullSpinService.close();
          },
        );
        break;
      case 'invoice':
        this._ufservice.fhdSyncInvoice(ids).subscribe(
          res => {
            if (res.code === 0) {
              this.reload();
            }
          },
          () => {
            this.fullSpinService.close();
          },
          () => {
            this.fullSpinService.close();
          },
        );
        break;
      default:
        break;
    }
  }

  /**
   * 自动核销
   */
  autoHX(): void {
    const hxw_arr = this.selectedRows.filter(v => v.hxw == 1).map(m => m.id);
    if (hxw_arr.length == 0) {
      const ids: number[] = this.getRowCheckIds();
      this.fullSpinService.createOpen();
      this._hkhxService.autoHX(ids).subscribe(res => {
        this.fullSpinService.close();
        if (res.code === 0) {
          this.st.reload();
        }
      });
    } else {
      this.errorService.message.error(
        `${String(hxw_arr)} 项已经核销完，不能重复核销`,
      );
    }
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._ufservice.removeFhd(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 导出响应数据预处理
   * @param {any[]} items
   */
  exportProcess(items: any[]): any[] {
    const data = [];
    items.forEach(item => {
      item.hxw = item.hxw == 0 ? '未核销完' : '已核销完';
      item.status = item.status_name;
      item.invoice_no = []
      if (item.invoice_dtls.length > 0) {
        item.invoice_dtls.forEach(ele => {
          item.invoice_no.push(ele.invoice.cinfotypecode)
        });
        item.invoice_no = (item.invoice_no).join(" ")
      }
      data.push(item);
    });

    return data;
  }


  /**
   * @description: 发票详情弹窗
   * @param {Object} row 行数据
   */
  showDtlModal(row): void {
    this.modal
      .createStatic(
        MarketingInvoiceReceiptListComponent,
        { record: row },
        { size: 'lg' },
      )
      .subscribe(() => { });
  }
  /** 新增 */
  add() {
    this.modal
      .createStatic(MarketingSalereqDispatchListComponent, { sale_request_id: this.sale_request_id, sale_request_type: this.sale_request_type }, { size: 1200 })
      .subscribe(() => this.st.reload());
  }
}
