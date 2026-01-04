import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { NzMessageService } from 'ng-zorro-antd';
import { transformFloat } from '../../../../utils/utils-function';
import { SaleRecordService } from '../../../../service/salerecord.service';
import { MarketingSalerecordDetailEditComponent } from '../detail-edit/detail-edit.component';
import { MarketingSalerecordPartnerEditComponent } from '../partner-edit/partner-edit.component';
import { MarketingSalerecordPriceAdjustmentComponent } from '../price-adjustment/price-adjustment.component';
import { MarketingSalerecordTerminalsModalComponent } from '../terminals-modal/terminals-modal.component';
import { MarketingSalerecordPromoterRepeatListComponent } from '../promoter-repeat-list/promoter-repeat-list.component';
// 终端备案PX
import { MarketingSalerecordPromoterPutRecordsComponent } from '../promoter-put-records/promoter-put-records.component';
import { MarketingSalerecordPriceAdjustmentLogComponent } from '../price-adjustment-log/price-adjustment-log.component';

@Component({
  selector: 'app-marketing-salerecord-detail-list',
  templateUrl: './detail-list.component.html',
  styleUrls: ['./detail-list.component.less'],
})
export class MarketingSalerecordDetailListComponent extends TableBasis
  implements OnInit {
  url: string = '/sale_record/dtl/list';
  /** 用标记新旧数据对比 */
  isChangeVisible: boolean;
  /** 主单传过来的数据 */
  record: any = {};
  transformFloat: Function = transformFloat;
  /** 终端全选是否选中 */
  allTerminalSelected: boolean = false;
  /** 终端全选状态 */
  indeterminate: boolean = false;

  /** 备案表明细 */
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      render: 'id',
      // format: item => {
      //   return item.status == 0
      //     ? `${item.id}<span class="red ml-xs">废</span>`
      //     : `${item.id}`;
      // },
    },
    {
      title: '终端',
      index: 'terminals',
      render: 'terminals',
      renderTitle: 'terminalTitle',
    },
    {
      title: '货品',
      index: 'goods.name',
      render: 'goods_name',
      renderTitle: 'goods_name',
    },
    { title: '规格', index: 'goods.type', render: 'goods_type' },
    { title: '中标价', index: 'bid_price' },
    { title: '开单扣率', index: 'delivery_rate' },
    { title: '出票价', index: 'ticket_price', render: 'ticket_price' },
    { title: '有无票折', index: 'has_discount', type: 'yn', yn: { truth: 1 } },
    { title: '票折扣率', index: 'discount_rate' },
    { title: '与客户JS价', index: 'deal_price', render: 'deal_price' },
    { title: '价格差异原因', index: 'price_memo', render: 'price_memo' },
    {
      title: '一级推广供价',
      index: 'price_1',
      render: 'price_1',
      iif: () => this.deepGet(this.record, 'sale_level') > 0,
    },
    {
      title: '二级推广供价',
      index: 'price_2',
      render: 'price_2',
      iif: () => this.deepGet(this.record, 'sale_level') > 1,
    },
    {
      title: '三级推广供价',
      index: 'price_3',
      render: 'price_3',
      iif: () => this.deepGet(this.record, 'sale_level') > 2,
    },
    {
      title: '四级推广供价',
      index: 'price_4',
      render: 'price_4',
      iif: () => this.deepGet(this.record, 'sale_level') > 3,
    },
    {
      title: '五级推广供价',
      index: 'price_5',
      render: 'price_5',
      iif: () => this.deepGet(this.record, 'sale_level') > 4,
    },
    { title: '备注', index: 'memo', render: 'memo' },
    {
      title: '操作',
      width: '0px',
      className: 'text-center text-nowrap',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          iif: item => item._auth && item._auth.edit,
          click: record => {
            this.modal
              .create(
                MarketingSalerecordDetailEditComponent,
                {
                  record,
                  masterRecord: this.record,
                },
                {
                  size: 800,
                  modalOptions: { nzClassName: 'modalFixedHeight' },
                },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '复制',
          iif: () => this.deepGet(this.record, '_auth.edit'),
          pop: { title: '确认复制吗?' },
          click: record => {
            this._saleRecordService.copyDtl(record.id).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          },
        },
        {
          text: '激活',
          iif: item => item.status == 0 && this.deepGet(item, '_auth.activate'),
          pop: { title: '确认激活吗?' },
          click: item => {
            this._saleRecordService.activateDtl(item.id).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          },
        },
        {
          text: '废除',
          iif: item => item.status == 1 && this.deepGet(item, '_auth.abandon'),
          pop: { title: '确认废除吗?' },
          click: item => {
            this._saleRecordService.abandonDtl(item.id).subscribe(res => {
              if (res.code === 0) {
                this.st.reload();
              }
            });
          },
        },
        {
          text: '<span class="red">有重复</span>',
          acl: {
            ability: ['salerecorddtl.repeat.notice'],
          },
          iif: item => item.repeat > 0,
          click: item => {
            this.modal
              .createStatic(
                MarketingSalerecordPromoterRepeatListComponent,
                { main: item },
                { size: 1000 },
              )
              .subscribe();
          },
        },
        {
          iif: item => item._auth && item._auth.edit,
          text: '备案终端',
          click: item => {
            this.modal
              .createStatic(
                MarketingSalerecordPromoterPutRecordsComponent,
                { main: item, masterRecord: this.record },
                { size: 1000 },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          iif: item => item._auth && item._auth.change_price,
          text: '调价',
          click: record => {
            this.modal
              .create(
                MarketingSalerecordPriceAdjustmentComponent,
                {
                  record,
                  masterRecord: this.record,
                },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          iif: item => item._auth && item._auth.show_change_log,
          text: (item) => `调价日志(${item.change_price_record_count})`,
          click: (record) => {
            this.modal
              .create(
                MarketingSalerecordPriceAdjustmentLogComponent,
                {
                  record: record,
                  mainRecord: this.record,
                },
                { size: 1200 },
              )
              .subscribe(() => this.reload());
          },
        }
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _saleRecordService: SaleRecordService,
    private _message: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.params['sale_record_id'] = this.deepGet(this.record, 'id');
    this.STConfig.rowClassName = (record: STData, index) => {
      if (index % 2 == 0) {
        return this.deepGet(record._change, 'new') == 1
          ? this.deepGet(record, 'status') == 0
            ? 'disabled-tr-row new'
            : 'new'
          : this.deepGet(record, 'status') == 0
            ? 'disabled-tr-row'
            : '';
      } else {
        return this.deepGet(record._change, 'new') == 1
          ? this.deepGet(record, 'status') == 0
            ? 'disabled-tr-row new even'
            : 'new even'
          : this.deepGet(record, 'status') == 0
            ? 'disabled-tr-row even'
            : 'even';
      }
    };
  }

  /**
   * 终端全选
   * @param {boolean} isCheck 选中状态
   */
  allTerminal(isCheck): void {
    this.setTerminalCheckStatus(isCheck);
    this.singleTerminal();
  }

  /**
   * 单个终端选择
   * @param {boolean} isCheck 选中状态
   */
  singleTerminal(isCheck?): void {
    if (this.getDetailTerminalList().every(e => !e.check)) {
      this.indeterminate = false;
      this.allTerminalSelected = false;
    } else if (this.getDetailTerminalList().every(e => e.check)) {
      this.indeterminate = false;
      this.allTerminalSelected = true;
    } else {
      this.indeterminate = true;
    }
  }

  /**
   * 设置终端筛选框状态
   * @param {boolean} status
   */
  setTerminalCheckStatus(status: boolean): void {
    this.getDetailTerminalList().forEach(item => {
      item.check = status;
    });
  }

  /** 获取当页明细表终端数据集合 */
  getDetailTerminalList(): any[] {
    let arr = [];
    this.st._data.forEach(item => {
      if (
        Array.isArray(item.hy_terminals) &&
        Array.isArray(item.custom_terminals)
      ) {
        arr = arr.concat(item.hy_terminals).concat(item.custom_terminals);
      }
    });
    return arr;
  }

  /**
   * 查询终端选择项
   * @returns {number[]}
   */
  queryTerminalSelected(): number[] {
    return this.getDetailTerminalList()
      .filter(v => v.check)
      .map(m => m.id);
  }

  /**
   * 编辑终端合伙人
   */
  editPartner(e, item): void {
    e.stopPropagation();
    e.preventDefault();
    const editData = {
      ids: [item.id],
      operator_name: item.operator_name,
      operator_phone: item.operator_phone,
      settlement_point: item.settlement_point,
    };
    this.modal
      .create(
        MarketingSalerecordPartnerEditComponent,
        {
          i: editData,
          record: { id: item.terminal_id },
        },
        { size: 440 },
      )
      .subscribe(() => this.reload());
  }

  /** 打开终端列表 */
  openTerminalModal(e, item): void {
    e.stopPropagation();
    e.preventDefault();
    this.modal
      .createStatic(
        MarketingSalerecordTerminalsModalComponent,
        {
          i: { id: 0 },
          st: this.st,
          record: item,
          isChangeVisible: this.isChangeVisible,
          allTerminalSelected: this.allTerminalSelected,
          indeterminate: this.indeterminate,
        },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._saleRecordService.removeDtl(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 获取价格状态相关信息
   */
  getPriceStatus(item: any, type: string) {
    const isMatchType = type === item.max_price_index;

    return isMatchType
      ? {
        class: item.price_status !== 0 ? 'red point' : '',
        title: item.price_status !== 0 ? item.price_text || '' : '',
      }
      : { class: '', title: '' };
  }

  /**
   * 查看价格申请
   */
  checkPrice(item: any, type: string) {
    if (type !== item.max_price_index || item.price_status === 0) {
      return;
    }

    if (item.max_price_req_check_result && item.max_price_req_check_result.id) {
      this.router.navigate(['/marketing/pricereq'], {
        queryParams: { id: item.max_price_req_check_result.id }
      });
    } else {
      this._message.info('未匹配客户价格申请');
    }
  }
}
