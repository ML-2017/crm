import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn, STChange } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { filterObjEmpty } from '../../../../utils/utils-function';
import { NzMessageService } from 'ng-zorro-antd';
import { cloneDeep } from 'lodash';
import { format } from 'date-fns';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { SettlementTicketDiscountForm } from '../../../../interface/from.interface';
@Component({
  selector: 'app-settlement-apply-deduction-discount-edit',
  templateUrl: './deduction-discount-edit.component.html',
  styles: [
    `
      .mb20{
        margin-bottom: 20px;
      }
      .w160{
        width: 160px;
      }
      .w100{
        width: 100px;
      }
      .flex {
        display: flex;
        align-items: center;
      }
    `,
  ],
})
export class SettlementApplyDeductionDiscountEditComponent extends TableBasis
  implements OnInit {
  record: any = {};
  main: any = {};
  has_ticket_discount_ledger: boolean = false;
  /** Tabs标签 */
  tabs: string[] = ['bargain', 'compensation'];
  /** 二次议价 */
  bargainDiscountData: any[] = [];
  bargainChecked: any[] = [];
  /** 库存补差 */
  compensationReservationData: any[] = [];
  compensationChecked: any[] = [];
  loadingBtn: Boolean = false
  loadingBargain: Boolean = false
  loadingCompensation: Boolean = false
  params: any = {
    terminal_name: '',
    start_date: '',
    end_date: ''
  }
  dateRange: Date[] = [];
  bargainCount: number = 0
  compensationCount: number = 0
  bargainAmount: number = 0
  compensationAmount: number = 0
  totalAmount: number = 0
  /** 销售折扣 */
  sale_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    {
      title: '配送商业公司',
      render: 'company',
    },
    {
      title: '货品(ID/名称/规格)',
      render: 'goods',
    },
    {
      title: '批号',
      index: 'c_batch',
    },
    {
      title: '终端名称',
      render: 'terminal',
    },
    {
      title: '配送日期',
      index: 'ds_date',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
    },
    { title: '配送数量', index: 'num' },
    { title: '票折金额', index: 'amount' },
    { title: '剩余未抵扣', index: 'un_deduct_amount' },
    { title: '预占', index: 'occupied_amount' },
    { title: '本次抵扣', render: 'now_deduct_amount' },
  ];
  /** 医院预留 */
  hospital_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    {
      title: '配送商业公司',
      render: 'company',
    },
    {
      title: '货品(ID/名称/规格)',
      render: 'goods',
    },
    {
      title: '批号',
      index: 'c_batch',
    },
    {
      title: '终端名称',
      render: 'terminal',
    },
    {
      title: '库存日期',
      index: 'ds_date',
      type: 'date',
      dateFormat: 'YYYY-MM-DD',
    },
    { title: '库存数量', index: 'num' },
    { title: '票折金额', index: 'amount' },
    { title: '剩余未抵扣', index: 'un_deduct_amount' },
    { title: '预占', index: 'occupied_amount' },
    { title: '本次抵扣', render: 'now_deduct_amount' },
  ];
  constructor(
    private _injector: Injector,
    private _modal: NzModalRef,
    private _settlementService: SettlementApplyService,
    private _message: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.params.settlement_dtl_id = this.record.id;
    this.params.delivery_company_id = this.main.delivery_company_id;
    this.params.goods_id = this.deepGet(this.record, 'goods.id');
    this.params.c_batch = this.record.c_batch;
    if (this.has_ticket_discount_ledger) {
      this.params.is_need_terminal = 1
    }
    this.getBargainDiscountList()
    this.getCompensationReservationList()
  }

  /**
   * 获取二次议价折扣列表
   */
  getBargainDiscountList(): void {
    this.loadDataList('bargain');
  }

  /**
   * 获取库存补差预留列表
   */
  getCompensationReservationList(): void {
    this.loadDataList('compensation');
  }

  /**
   * 统一的数据加载方法
   * @param type 数据类型：'bargain' | 'compensation'
   */
  private loadDataList(type: 'bargain' | 'compensation'): void {
    // 设置加载状态
    this.setLoadingState(type, true);

    const params = this.prepareParams(type);

    const serviceCall = type === 'bargain'
      ? this._settlementService.getSettlementDtlBargainList(filterObjEmpty(params))
      : this._settlementService.getSettlementDtlCompensationList(filterObjEmpty(params));

    serviceCall.subscribe({
      next: (res) => {
        this.setLoadingState(type, false);
        if (res.code === 0) {
          this.processDataList(res.data, type);
          this.updateCountAndCalculate(res.count, type);
        } else {
          this._message.error(`获取${type === 'bargain' ? '二次议价' : '库存补差'}数据失败`);
        }
      },
      error: (error) => {
        this.setLoadingState(type, false);
        console.error(`获取${type === 'bargain' ? '二次议价' : '库存补差'}数据出错:`, error);
        this._message.error(`获取${type === 'bargain' ? '二次议价' : '库存补差'}数据出错`);
      }
    });
  }

  /**
   * 设置加载状态
   * @param type 数据类型
   * @param loading 加载状态
   */
  private setLoadingState(type: 'bargain' | 'compensation', loading: boolean): void {
    if (type === 'bargain') {
      this.loadingBargain = loading;
    } else {
      this.loadingCompensation = loading;
    }
  }

  /**
   * 准备请求参数
   * @param type 数据类型
   * @returns 处理后的参数
   */
  private prepareParams(type: 'bargain' | 'compensation'): any {
    const params = cloneDeep(this.params);
    if (type === 'compensation') {
      delete params.operator_id;
    }
    return params;
  }

  /**
   * 处理数据列表
   * @param data 原始数据
   * @param type 数据类型
   */
  private processDataList(data: any[], type: 'bargain' | 'compensation'): void {
    const checkedArray = type === 'bargain' ? this.bargainChecked : this.compensationChecked;

    data.forEach(item => {
      // 处理已有抵扣金额的项目
      if (Number(item.now_deduct_amount) !== 0) {
        item.checked = true;
        if (!checkedArray.some(checkedItem => checkedItem.id === item.id)) {
          checkedArray.push(item);
        }
      }

      // 处理已选中的项目
      const existingCheckedItem = checkedArray.find(checkedItem => checkedItem.id === item.id);
      if (existingCheckedItem) {
        item.checked = true;
        item.now_deduct_amount = existingCheckedItem.now_deduct_amount;
      }
    });

    // 更新对应的数据数组
    if (type === 'bargain') {
      this.bargainDiscountData = data;
    } else {
      this.compensationReservationData = data;
    }
  }

  /**
   * 更新计数并计算总金额
   * @param count 数据总数
   * @param type 数据类型
   */
  private updateCountAndCalculate(count: number, type: 'bargain' | 'compensation'): void {
    if (type === 'bargain') {
      this.bargainCount = count;
    } else {
      this.compensationCount = count;
    }
    this.calculateTotalAmount();
  }

  /**
   * 检查是否有选中项
   * @returns {boolean} 是否选中
   */
  isChecked(): boolean {
    const hasCheckedItems = [...this.bargainChecked, ...this.compensationChecked].length > 0;
    return hasCheckedItems
  }

  /**
   * 二次议价表格组件变更事件
   * @param {STChange} event
   */
  bargainChange(event: STChange): void {
    if (event.type == 'checkbox') {
      const previousCheckedIds = this.bargainChecked.map(item => item.id);
      const currentCheckedIds = event.checkbox.map(item => item.id);

      // 找出新增勾选的数据（当前有但之前没有的）
      const newlyChecked = event.checkbox.filter(item => !previousCheckedIds.includes(item.id));
      // 找出取消勾选的数据（之前有但当前没有的）
      const newlyUnchecked = this.bargainChecked.filter(item => !currentCheckedIds.includes(item.id));

      // 处理新增勾选的数据：将 un_deduct_amount 赋值给 now_deduct_amount
      newlyChecked.forEach(item => {
        item.now_deduct_amount = item.un_deduct_amount;
      });

      // 处理取消勾选的数据：将 now_deduct_amount 清零
      newlyUnchecked.forEach(item => {
        item.now_deduct_amount = 0;
        // 同时更新原始数据中的 now_deduct_amount
        const originalItem = this.bargainDiscountData.find(dataItem => dataItem.id === item.id);
        if (originalItem) {
          originalItem.now_deduct_amount = 0;
        }
      });

      // 更新原始数据中新增勾选项的 now_deduct_amount
      newlyChecked.forEach(item => {
        const originalItem = this.bargainDiscountData.find(dataItem => dataItem.id === item.id);
        if (originalItem) {
          originalItem.now_deduct_amount = item.un_deduct_amount;
        }
      });

      this.bargainChecked = event.checkbox;
      this.calculateTotalAmount();
    }
    if (event.type == 'pi') {
      this.bargainDiscountData.forEach(item => {
        if (this.bargainChecked.some(checkedItem => checkedItem.id === item.id)) {
          item.checked = true;
        }
      });
    }
  }

  /**
   * 库存补差表格组件变更事件
   * @param {STChange} event
   */
  compensationChange(event: STChange): void {
    if (event.type == 'checkbox') {
      const previousCheckedIds = this.compensationChecked.map(item => item.id);
      const currentCheckedIds = event.checkbox.map(item => item.id);

      // 找出新增勾选的数据（当前有但之前没有的）
      const newlyChecked = event.checkbox.filter(item => !previousCheckedIds.includes(item.id));
      // 找出取消勾选的数据（之前有但当前没有的）
      const newlyUnchecked = this.compensationChecked.filter(item => !currentCheckedIds.includes(item.id));

      // 处理新增勾选的数据：将 un_deduct_amount 赋值给 now_deduct_amount
      newlyChecked.forEach(item => {
        item.now_deduct_amount = item.un_deduct_amount;
      });

      // 处理取消勾选的数据：将 now_deduct_amount 清零
      newlyUnchecked.forEach(item => {
        item.now_deduct_amount = 0;
        // 同时更新原始数据中的 now_deduct_amount
        const originalItem = this.compensationReservationData.find(dataItem => dataItem.id === item.id);
        if (originalItem) {
          originalItem.now_deduct_amount = 0;
        }
      });

      // 更新原始数据中新增勾选项的 now_deduct_amount
      newlyChecked.forEach(item => {
        const originalItem = this.compensationReservationData.find(dataItem => dataItem.id === item.id);
        if (originalItem) {
          originalItem.now_deduct_amount = item.un_deduct_amount;
        }
      });

      this.compensationChecked = event.checkbox;
      this.calculateTotalAmount();
    }
    if (event.type == 'pi') {
      this.compensationReservationData.forEach(item => {
        if (this.compensationChecked.some(checkedItem => checkedItem.id === item.id)) {
          item.checked = true;
        }
      });
    }
  }

  /**
   * 计算底部合计金额
   */
  calculateTotalAmount(): void {
    this.compensationAmount = this.calculateAmount(this.compensationChecked);
    this.bargainAmount = this.calculateAmount(this.bargainChecked);
    this.totalAmount = Math.round((this.compensationAmount + this.bargainAmount) * 100) / 100;
  }

  /**
   * 计算指定数组的金额的总和
   * @param items 数据项数组
   * @returns 计算后的金额（保留2位小数）
   */
  private calculateAmount(items: any[]): number {
    const total = items.reduce((acc, curr) => {
      const amount = parseFloat(curr.now_deduct_amount) || 0;
      return acc + amount;
    }, 0);
    return Math.round(total * 100) / 100;
  }

  /**
   * 编辑细单单个字段
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   * @param {string} type 字段类型
   */
  nowDeductAmountChange(value, item, instance, type: 'bargain' | 'compensation'): void {
    const numericValue = Number(value);
    const maxValue = Number(item.un_deduct_amount) || 0;
    // 验证范围
    if (numericValue < 0) {
      this._message.warning('数值不能小于0');
      instance.recoverValue();
      return;
    } else if (numericValue > maxValue) {
      this._message.warning(`数值不能大于剩余未抵扣金额：${maxValue}`);
      instance.recoverValue();
      return;
    }
    // 更新当前行的本次抵扣数值
    item.now_deduct_amount = numericValue;
    if (type == 'bargain' && item.checked) {
      const originalItem = this.bargainChecked.find(dataItem => dataItem.id === item.id);
      if (originalItem) {
        originalItem.now_deduct_amount = numericValue;
      }
    }
    if (type == 'compensation' && item.checked) {
      const originalItem = this.compensationChecked.find(dataItem => dataItem.id === item.id);
      if (originalItem) {
        originalItem.now_deduct_amount = numericValue;
      }
    }
    this.calculateTotalAmount();
    instance.loading = false;
  }

  clearParams(): void {
    this.dateRange = []
    this.params.terminal_name = ''
    this.params.ds_date_from = ''
    this.params.ds_date_to = ''
  }
  /**
   * 搜索功能
   * @param tab 标签类型
   */
  tabSearchFrom(tab: 'bargain' | 'compensation'): void {
    this.loadDataList(tab);
  }

  /**
   * 重置功能
   * @param tab 标签类型
   */
  tabReset(tab: 'bargain' | 'compensation'): void {
    Promise.resolve().then(() => {
      this.clearParams();
      this.loadDataList(tab);
    });
  }
  //日期选择
  onChangeDate(value) {
    if (value.length > 0) {
      this.params.ds_date_from = format(value[0], 'YYYY-MM-DD')
      this.params.ds_date_to = format(value[1], 'YYYY-MM-DD')
    } else {
      this.params.ds_date_from = ''
      this.params.ds_date_to = ''
    }
  }
  /**
   * 提交
   */
  submit(): void {
    let array = this.bargainChecked.concat(
      ...[this.compensationChecked],
    );
    let ticket_discount_ledger_dtl_ids = array.map(m => ({ id: m.id, deduct_amount: m.now_deduct_amount }))
    let params: SettlementTicketDiscountForm = {
      settlement_dtl_id: this.record.id,
      ticket_discount_ledger_dtl_ids,
    }
    this.loadingBtn = true
    this._settlementService.addSettlementTicketDiscount(params).subscribe(res => {
      if (res.code === 0) {
        this._modal.close(true);
        this.loadingBtn = false
      } else {
        this.loadingBtn = false
      }
    });
  }

  close() {
    this._modal.destroy();
  }
}
