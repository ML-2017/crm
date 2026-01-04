import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData, STChange } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { NzMessageService } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import {
  SalereqDtlForm,
  calculateBatchSuggestForm,
} from '../../../../interface/from.interface';
import { MarketingSalereqDetailEditComponent } from '../detail-edit/detail-edit.component';
import { SalereqService } from '../../../../service/salereq.service';
import { BondService } from '../../../../service/bond.service';
import { MarketingSalereqEditDtlBondComponent } from '../edit-dtl-bond/edit-dtl-bond.component';
import { MarketingSalereqStatementEditComponent } from '../statement-edit/statement-edit.component';
import { MarketingSalereqBatchSelectComponent } from '../batch-select/batch-select.component';
import { MarketingSalereqEditQuantityComponent } from '../edit-quantity/edit-quantity.component';
import { MarketingSalereqDetailCodeComponent } from '../detail-code/detail-code.component';
import { MarketingSalereqSalesReturnCodeComponent } from '../sales-return-code/sales-return-code.component';
import { MarketingSalereqOrderOccupancyListComponent } from '../order-occupancy-list/order-occupancy-list.component';
import { NzModalService } from 'ng-zorro-antd/modal';
@Component({
  selector: 'app-marketing-salereq-detail-list',
  templateUrl: './detail-list.component.html',
  styleUrls: ['../detail-list.less'],
})
export class MarketingSalereqDetailListComponent extends TableBasis
  implements OnInit {
  url: string = '/sale_request/dtl/list';
  historyUrl: string = '/sale_request/dtl/history';
  inventoryUrl: string = '/goods/stock/list';
  batchsUrl: string = '/sale_request/dtl/batch/index';
  directConnectUrl: string =
    '/sale_request/dtl/delivery_company_inventory_data';
  record: any = {};
  // 批号提示数据
  inventoryMsgList: any = [];
  // 当前点击的细单
  dtl_data: any = {};
  // 批号
  batches = [];
  /** 当前展开的标签模块 */
  expandTabs: string = 'batchs';
  idx: number = 0;
  isFold: boolean = false;

  // 加载更多
  isMore: boolean = false;

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
    },
  };

  /** 申请单明细 */
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', fixed: 'left', render: 'id', renderTitle: 'id_title' },
    { title: '货品名称', index: 'goods.name', width: '200px', render: 'goods' },
    { title: '货品规格', index: 'goods.type', width: '300px' },
    {
      title: '单价',
      index: 'unit_price',
      render: 'unit_price',
      width: '100px',
    },
    {
      title: '折后价',
      index: 'discount_price',
      render: 'discount_price',
      width: '100px',
    },
    {
      title: 'JS价',
      index: 'deal_price',
      width: '80px',
      render: 'deal_price',
    },
    {
      title: '数量',
      index: 'quantity',
      width: '100px',
      key: 'quantity',
      statistical: { type: 'sum', currency: false },
      render: 'quantity',
    },
    {
      title: 'JS类型',
      width: '80px',
      index: 'js_type_text',
    },
    {
      title: '件数',
      index: 'amount',
      width: '80px',
      key: 'amount',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '总价',
      index: 'total',
      statistical: { type: 'sum', currency: false },
      key: 'total',
      width: '80px',
    },
    {
      title: '折扣',
      index: 'new_discount',
      statistical: { type: 'sum', currency: false },
      key: 'new_discount',
      width: '80px',
      render: 'new_discount',
    },
    {
      title: '建议批号',
      index: 'batch_suggests',
      render: 'batch_suggests',
      width: '100px',
    },
    {
      title: '选择批号',
      index: 'batches',
      render: 'batches',
      width: '100px',
    },
    {
      title: '批号小号',
      index: 'package',
      width: '200px',
      render: 'package',
      acl: {
        ability: ['sqd.trumpet'],
      },
    },
    {
      title: '发货监管码',
      render: 'drug_code_list',
    },
    {
      title: '分值',
      index: 'point',
      className: 'text-right',
      statistical: {
        type: 'sum',
        currency: false,
      },
      key: 'point',
      width: '80px',
    },
    // {
    //   title: '备案信息',
    //   render: 'salerecord',
    // },
    {
      title: '任务表信息',
      render: 'task',
    },
    {
      title: '协议信息',
      render: 'saleagreement',
    },
    { title: '业绩单价', index: 'performance_price', render: 'performance_price' },
    { title: '计业绩折扣金额', index: 'is_performance_amount' },
    { title: '不计业绩折扣金额', index: 'no_performance_amount' },
    {
      title: '保证金',
      index: 'use_bond',
      width: '160px',
      iif: () => this.deepGet(this.record, '_auth.is_bind'),
      render: 'use_bond',
    },
    {
      title: '是否足够',
      index: 'is_enough',
      width: '80px',
      iif: () => this.deepGet(this.record, '_auth.is_bind'),
      type: 'tag',
      tag: {
        0: { text: '足够', color: 'green' },
        1: { text: '不足', color: 'red' },
      },
    },
    {
      title: '保证金归还日期',
      index: 'borrow_return_time',
      width: '120px',
      iif: () => this.deepGet(this.record, '_auth.is_bind'),
    },
    {
      title: '操作',
      width: '120px',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
      className: 'text-center',
      fixed: 'right',
      buttons: [
        {
          iif: item => item._auth.edit,
          text: '编辑',
          click: record => {
            this.modal
              .create(
                MarketingSalereqStatementEditComponent,
                {
                  record,
                  master_record: this.record,
                },
                {
                  size: 'md',
                  modalOptions: { nzClassName: 'modalFixedHeight' },
                },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          text: '批号选择',
          iif: item =>
            item._auth.add_batch &&
            this.record.sys_company.need_stock_manage == 1,
          click: record => {
            this.modal
              .create(
                MarketingSalereqBatchSelectComponent,
                {
                  record,
                  mainData: this.record,
                  type: 'salereq',
                  params: {
                    sys_company_id: this.record.sys_company_id,
                    goods_id: record.goods.id,
                    except_expire: 1,
                    show_used: 1,
                    except_used_for_dtl: record.id,
                    show_back_of_manager: this.record.creator_id,
                    show_allocation_used_for_dtl: record.id,
                  },
                },
                {
                  size: 1366,
                  modalOptions: { nzWrapClassName: 'bacth-select' },
                },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          acl: {
            ability: ['sale.bind.bond'],
          },
          iif: item => this.deepGet(item, '_auth.bind'),
          text: '保证金',
          click: record => {
            this.modal
              .create(
                MarketingSalereqEditDtlBondComponent,
                {
                  record,
                  mainData: this.record,
                },
                { size: 'md' },
              )
              .subscribe(() => this.reload());
          },
        },
        {
          acl: {
            ability: ['salereqdtl.change_js_type'],
          },
          text: item =>
            `${item._auth_msg.edit_js_type_msg
              ? '<span class="gray-400">JS类型</span>'
              : '<span>JS类型</span>'
            }`,
          click: record => {
            if (record._auth_msg.edit_js_type_msg) {
              this.message.info(record._auth_msg.edit_js_type_msg);
              return;
            }
            this.modal
              .create(
                MarketingSalereqStatementEditComponent,
                {
                  record,
                  master_record: this.record,
                  isJs: true,
                },
                {
                  size: 'md',
                  modalOptions: { nzClassName: 'modalFixedHeight' },
                },
              )
              .subscribe(() => this.reload());
          },
        }
      ],
    },
  ];

  /** 历史发货单 */
  dtlHistoryColumns: STColumn[] = [
    {
      title: '主单ID',
      index: 'sale_request_id',
      width: '80px',
      type: 'link',
      click: item => {
        this.router.navigate(['/marketing/salereq', item.sale_request_id]);
      },
    },
    {
      title: '所属公司',
      index: 'sale_request.sys_company.name',
      width: '80px',
    },
    { title: '发货日期', index: 'fhd.ddate', width: '80px' },
    { title: '货品名称', index: 'goods.name', width: '180px' },
    { title: '货品规格', index: 'goods.type', width: '300px' },
    { title: '单价', index: 'unit_price', width: '100px' },
    { title: 'JS价', index: 'deal_price', width: '80px' },
    { title: '数量', index: 'quantity', render: 'quantity', width: '100px' },
    { title: '件数', index: 'amount', width: '80px' },
    { title: '总价', index: 'total', width: '80px' },
    { title: '折扣', index: 'new_discount', width: '80px' },
    { title: '分值', index: 'point', width: '80px' },
    { title: '批号小号', index: 'package', width: '200px', render: 'package' },
  ];

  /** 库存 */
  inventoryColumns: STColumn[] = [
    { title: '仓库编号', index: 'stocode' },
    { title: '仓库名称', index: 'stoname' },
    { title: '物料编码', index: 'materialcode' },
    { title: '批号', index: 'vbatchcode', render: 'batch' },
    { title: '拼箱标识', index: 'vfree5' },
    { title: '现存量', index: 'onhandnum' },
    { title: '可用量', index: 'atpnum' },
    { title: '订单占用', index: 'order_usage', render: 'order_usage' },
    { title: '包销锁定', index: 'allocation_usage' },
    { title: '剩余可用量', index: 'usable_quantity' },
    { title: '生产日期', index: 'dproducedate', render: 'dproducedate' },
    { title: '失效日期', index: 'dvalidate', render: 'dvalidate' },
    { title: '备注', index: 'vdef2' },
  ];

  /** 批号列表 */
  batchsColumns: STColumn[] = [
    { title: '序号', index: 'id' },
    { title: '仓库编码', index: 'storehouse.ncc.code' },
    { title: '仓库名称', index: 'storehouse.name' },
    { title: '存货编码', index: 'material.ncc.code' },
    { title: '批号', index: 'batch_no', render: 'batch' },
    { title: '拼箱标识', index: 'pieced_together_number' },
    { title: '生产日期', index: 'produced_at', render: 'produced_at' },
    { title: '失效日期', index: 'validated_at', render: 'validated_at' },
    { title: '发货数量', index: 'quantity', render: 'quantity' },
    { title: '折扣', index: 'discount' },
    { title: '折前单价', index: 'price_before_discount' },
    { title: '折前金额', index: 'total_before_discount' },
    { title: '折后单价', index: 'price_after_discount' },
    { title: '折后金额', index: 'total_after_discount' },
    { title: '业绩单价', index: 'performance_price' },
    { title: '计业绩折扣金额', index: 'is_performance_amount' },
    { title: '不计业绩折扣金额', index: 'no_performance_amount' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      className: 'text-center text-nowrap',
      buttons: [
        {
          iif: record =>
            this.deepGet(record, '_auth.delete') && !record.deleted_at,
          text: () => `<span class="text-red">删除</span>`,
          click: record => {
            this._salereqService.removeDtlBatch([record.id]).subscribe(() => {
              this.reload();
              // this._nzModalService.confirm({
              //   nzTitle: '批号处数据？',
              //   nzContent: '',
              //   nzOkText: '打开',
              //   nzOnOk: () => {
              //     this.reload()
              //   },
              //   nzCancelText: '折叠',
              //   nzOnCancel: () => {
              //     localStorage.setItem('click_id', null);
              //     this.reload()
              //   }
              // });
            });
          },
        },
        {
          iif: record =>
            this.deepGet(record, '_auth.delete') && !!record.deleted_at,
          text: '恢复',
          click: record => {
            this._salereqService
              .restoreDtlBatch([record.id])
              .subscribe(() => this.reload());
          },
        },
      ],
    },
  ];

  /** 商业直连 */
  dtlDirectConnectColumns: STColumn[] = [
    { title: '最新库存日期', index: 'inventory_date', width: '50px' },
    { title: '批号', render: 'goods_batch', width: '100px' },
    { title: '数量', render: 'inventory', width: '100px' },
    {
      title: '过去90天日均销售数量',
      index: 'total_avg_sale_number',
      width: '100px',
    },
    { title: '库存周转天数', index: 'zz_day', width: '100px' },
    { title: '库存风险提示', index: 'zz_warning_tips' },
  ];

  constructor(
    private _injector: Injector,
    public message: NzMessageService,
    private _bondService: BondService,
    private _salereqService: SalereqService,
    private _nzModalService: NzModalService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.scroll = { x: 'max-content' };
    localStorage.setItem('click_id', null);
  }

  /**
   * 明细响应数据预处理函数钩子
   * @param {STData[]} data
   * @returns {STData[]}
   */
  resprocessCallback(data: STData[]): STData[] {
    return data.map(m => {
      m.expand = this.isFold;
      m.isExpand = this.isFold;
      // if (m.id == localStorage.getItem('click_id')) {
      //   m.expand = true;
      //   m.isExpand = true;
      // } else {
      //   m.expand = false;
      //   m.isExpand = false;
      // }
      // m.isMore = false;

      return m;
    });
  }

  /** 关联保证金 */
  bindBond(): void {
    this._bondService
      .bindBond(this.deepGet(this.record, 'id'))
      .subscribe(res => {
        if (res.code === 0) {
          this.message.success('关联成功');
          this.reload();
        }
      });
  }

  /** 关联备案 */
  // bindSalerecord(): void {
  //   const ids: number[] = this.getRowCheckIds();
  //   this._salereqService.bindSalerecord(ids).subscribe(res => {
  //     if (res.code === 0) {
  //       this.reload();
  //     }
  //   });
  // }

  /** 关联协议 */
  bindSaleagreement(): void {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.bindSaleagreement(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 应用建议批号 */
  applyBatchSuggest(): void {
    const ids: number[] = this.getRowCheckIds();
    let params: calculateBatchSuggestForm = {
      sale_request_id: this.record.id,
      sale_request_dtl_ids: ids,
    };
    this._salereqService.applyBatchSuggest(params).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(
        MarketingSalereqStatementEditComponent,
        {
          i: { id: 0 },
          master_record: this.record,
        },
        { size: 'md' },
      )
      .subscribe(boolean => {
        if (boolean) {
          this.reload();
        }
      });
  }

  /** 批量新增 */
  batchAdd(): void {
    this.modal
      .createStatic(
        MarketingSalereqDetailEditComponent,
        {
          i: { id: 0 },
          master_record: this.record,
          isBatch: true,
        },
        { size: 'md' },
      )
      .subscribe(boolean => {
        if (boolean) {
          this.reload();
        }
      });
  }

  /**
   * 编辑细单单个字段
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   * @param {string} type 字段类型
   */
  editDtlChange(value, item, instance, type): void {
    if (type && type === 'quantity') {
      // 确定当前操作允许的金额类型（正数或负数）
      const shouldBeNegative = this.record.type === 2;
      const isValid = shouldBeNegative ? value.quantity < 0 : value.quantity > 0;
      const errorMessage = shouldBeNegative
        ? '退单只能输入负数'
        : '只能输入正数';

      if (!isValid) {
        this.message.warning(errorMessage);
        instance.recoverValue();
        return;
      }
    }
    const params: SalereqDtlForm = {
      sale_request_id: this.record.id,
      price_id: item.price_id,
      unit_price: item.unit_price,
      quantity: item.quantity,
      sale_record_dtl_id: this.deepGet(item, 'sale_record_dtl.id'),
      agreement_id: this.deepGet(item, 'agreement_dtl.agreement_id'),
      memo: item.memo,
      js_type: item.js_type,
      task_goods_id: item.task_goods_id,
    };

    this._salereqService
      .editDtl(item.id, Object.assign(params, value))
      .subscribe(res => {
        if (res.code === 0) {
          instance.loading = false;
          this.reload();
        } else {
          instance.recoverValue();
        }
      });
  }

  /**
   * 编辑保证金金额
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  bindBondChange(value, item, instance): void {
    const params = {
      source_dtl_id: item.id,
      tg_bond_id: item.tg_bond_id,
      money: value.use_bond,
      borrow_return_time:
        item.deal_price * item.quantity > item.use_bond
          ? item.borrow_return_time
          : null,
    };
    this._bondService.bondDtlEditBind(params).subscribe(res => {
      if (res.code === 0) {
        instance.loading = false;
        this.reload();
      } else {
        instance.recoverValue();
      }
    });
  }

  /**
   * 单独编辑细单批号小号
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editDtlPackage(value, item, instance): void {
    this._salereqService.editDtlPackage(item.id, value).subscribe(res => {
      if (res.code === 0) {
        instance.loading = false;
        this.reload();
      } else {
        instance.recoverValue();
      }
    });
  }

  /**
   * 编辑发货数量
   * @param {any} row
   */
  editQuantity(row: any): void {
    this.modal
      .createStatic(
        MarketingSalereqEditQuantityComponent,
        { record: row, mainData: this.record },
        { size: 600 },
      )
      .subscribe(() => {
        this.reload();
        // this._nzModalService.confirm({
        //   nzTitle: '批号处数据？',
        //   nzContent: '',
        //   nzOkText: '打开',
        //   nzOnOk: () => {
        //     localStorage.setItem('click_id', row.sale_request_dtl_id);
        //     this.reload()
        //   },
        //   nzCancelText: '折叠',
        //   nzOnCancel: () => {
        //     localStorage.setItem('click_id', null);
        //     this.reload()
        //   }
        // });
      });
  }
  // 获取点击idx
  checkboxChange(value: STChange) {
    if (value.click) {
      this.idx = value.click.index;
    }
    super.checkboxChange(value);
  }
  /**
   * 细单行展开事件回调
   * @param {any} item 行数据
   * @param {'history'|'inventory'|'batchs'} type 类型
   */
  rowExpand(
    item,
    type: 'history' | 'inventory' | 'batchs' | 'direct_connect',
  ): void {
    if (
      type === 'direct_connect' &&
      !this.deepGet(this.record, 'company.is_direct_connect')
    ) {
      this.message.info('该配送公司未做数据直连，无流向数据~');
      return;
    }
    if (item.expand) {
      localStorage.setItem('click_id', null);
    } else {
      localStorage.setItem('click_id', item.id);
    }
    if (this.expandTabs === type) {
      item.expand = !item.expand;
      item['isExpand'] = !item['isExpand'];
      this.inventoryMsgList = [];
    } else {
      item.expand = true;
      item['isExpand'] = true;
    }
    this.isMore = false;
    item.isMore = false;
    this.expandTabs = type;
    this.batches = item.batches;

    if (type === 'inventory') {
      this.dtl_data = item;
    } else {
      this.inventoryMsgList = [];
    }
  }

  /**
   * 加载更多
   */
  bheckMroe(item): void {
    item.isMore = true;
    this.isMore = true;
    item.expand = !item.expand;
    item['isExpand'] = !item['isExpand'];
    setTimeout(() => {
      item.expand = true;
      item['isExpand'] = true;
      this.expandTabs = 'inventory';
    }, 100);
    this.inventoryMsgList = [];
  }
  // 可用量不等于现存量时颜色标记
  inventoryRowClassName = (record: STData, index) => {
    let color = '';
    if (record.stock_quantity != record.quantity) {
      color = 'red';
    }
    this.batches.forEach(ele => {
      if (
        ele.storehouse_id === this.deepGet(record, 'storehouse.id') &&
        ele.batch_no === record.vbatchcode &&
        ele.material_id === this.deepGet(record, 'material.id') &&
        ele.pieced_together_number === record.vfree5
      ) {
        color = 'blue-00bbff';
      }
    });
    return index % 2 === 0 ? color : `${color} even`;
  };

  /**
   * 历史记录响应数据预处理
   * @param {STData} 表格数据
   * @param {any} 原始数据
   * @returns {STData}
   */
  historyProcess = (data: STData[], oldData?: any): STData => {
    if (this.st) this.st.noResult = this.STConfig.noResult;
    return data;
  };

  /**
   * 批号列表响应数据预处理
   * @param {STData} 表格数据
   * @param {any} 原始数据
   * @returns {STData}
   */
  batchsProcess = (data: STData[], oldData?: any): STData => {
    if (this.st) this.st.noResult = this.STConfig.noResult;
    return data;
  };

  /**
   * 批号列表行样式
   */
  batchsRowClassName = (record: STData, index) => {
    let color = '';
    if (this.deepGet(record, '_auth.delete') && !!record.deleted_at) {
      color = 'gray-400';
    }
    return index % 2 === 0 ? color : `${color} even`;
  };

  /**
   * 库存响应数据预处理
   * @param {STData} 表格数据
   * @param {any} 原始数据
   * @returns {STData}
   */
  inventoryProcess = (data: any, oldData?: any): STData => {
    // 处理批号提示数据
    let msgList = data;
    let batches = this.dtl_data.batches;
    let newArr = [];

    batches.forEach(item => {
      newArr.push(item.batch_no);
    });
    for (let batch_no of newArr) {
      msgList = msgList.filter(item => {
        return batch_no !== item.vbatchcode;
      });
    }
    msgList.forEach(ele => {
      if (ele.back_flag > 0) {
        this.inventoryMsgList.push(
          `批号${ele.vbatchcode}有退货${ele.back_flag}未发`,
        );
      }
      if (ele.piecemeal_quantity > 0) {
        this.inventoryMsgList.push(
          `批号${ele.vbatchcode}有拆零${ele.piecemeal_quantity}未发`,
        );
      }
    });
    if (this.st) this.st.noResult = this.STConfig.noResult;
    this.st._data[this.idx].inventoryLength = data.length;
    let showData = [];
    if (data.length <= 5 || this.isMore) {
      return data;
    } else {
      let promotionData = [];
      let ordinaryData = [];
      data.forEach(ele => {
        if (ele.back_flag || ele.remain || ele.piecemeal || ele.unsaleable) {
          promotionData.push(ele);
        } else {
          ordinaryData.push(ele);
        }
      });
      showData = promotionData.concat(ordinaryData);
      return showData.slice(0, promotionData.length + 5);
    }
  };

  /** 删除细单 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._salereqService.removeDtl(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 取绝对值
   * @param {number} value
   * @return {number}
   */
  retAbsVal(value: number): number {
    return Math.abs(value);
  }

  setColor(item) {
    if (Math.abs(item.new_discount) > Math.abs(item.total) * 0.5) {
      return 'red';
    }
  }
  //查看更多溯源码
  checkCodeMore(item) {
    this.modal
      .create(
        MarketingSalereqDetailCodeComponent,
        {
          record: item,
          pageType: 'detail-list'
        },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  //监管码导入
  importCode(item) {
    this.modal
      .create(
        MarketingSalereqSalesReturnCodeComponent,
        {
          record: item,
        },
        { size: 'md' },
      )
      .subscribe(() => this.reload());
  }

  //刷新建议批号
  updateBatchuggests(id: number) {
    let params: calculateBatchSuggestForm = {
      sale_request_id: this.record.id,
      sale_request_dtl_ids: [id],
    };
    this._salereqService.calculateBatchSuggest(params).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 折叠展开 */
  fold(): void {
    this.expandTabs = 'batchs';
    this.isFold = !this.isFold;
    this.reload();
  }

  /** 查看订单占用 */
  checkOrderUsage(item) {
    let params = {
      material_id: this.deepGet(item, 'material.id'),
      storehouse_id: this.deepGet(item, 'storehouse.id'),
      vbatchcode: item.vbatchcode,
      vfree5: item.vfree5,
      sys_company_id: this.deepGet(item, 'organize.sys_company_id'),
      sale_request_id: this.record.id,
    };
    this.modal
      .create(
        MarketingSalereqOrderOccupancyListComponent,
        { record: params },
        { size: 1400 },
      )
      .subscribe(() => { });
  }
}
