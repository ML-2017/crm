import { Component, OnInit } from '@angular/core';
import { SalereqService } from '../../../../service/salereq.service';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn, STChange } from '@delon/abc';
import { bindSaleDiscountForm } from '../../../../interface/from.interface';
import { CacheService } from '@delon/cache';
import { filterObjEmpty } from '../../../../utils/utils-function';
import { NzMessageService } from 'ng-zorro-antd';
import { cloneDeep } from 'lodash';
@Component({
  selector: 'app-marketing-salereq-discount-add',
  templateUrl: './discount-add.component.html',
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
export class MarketingSalereqDiscountAddComponent implements OnInit {
  record: any = {};
  /** Tabs标签 */
  tabs: string[] = ['sale', 'ticket', 'retreat'];
  /** 认款数据 */
  saleDiscountData: any[] = [];
  saleChecked: any[] = [];
  /** 期初数据 */
  hospitalReservationData: any[] = [];
  hospitalChecked: any[] = [];
  /** 医院预留新数据 */
  hospitalReservationDataNew: any[] = [];
  hospitalCheckedNew: any[] = [];
  loading: Boolean = true
  loadingBtn: Boolean = false
  params: any = {
    keyword: null,
    type: null,
    is_performance: null
  }
  total_discount: number = 0
  immediate_discount: number = 0
  sale_discount_total: number = 0
  /**折扣类型 */
  saleDiscountType = this.cacheService.getNone('ddl')['SALE_DISCOUNT.TYPE']
  ticketDiscountType = this.cacheService.getNone('ddl')['TICKET.DISCOUNT.TYPE']
  saleDiscountCount: number = 0
  hospitalReservationCount: number = 0
  retreatCount: number = 0


  /** 销售折扣 */
  sale_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '折扣类型', index: 'type_name' },
    { title: '业务员', index: 'operator.name', render: 'operator' },
    { title: '部门名称', index: 'dept.name', render: 'dept' },
    {
      title: '余额', index: 'balance',
      key: 'balance', statistical: { type: 'sum', currency: false }
    },
    {
      title: '是否计入业绩', index: 'is_performance',
      render: 'is_performance'
    },
  ];
  /** 医院预留 */
  hospital_columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '创建日期', index: 'created_at', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '折扣类型', index: 'type_name' },
    { title: '部门名称', render: 'dept', },
    { title: '推广人', render: 'promoter' },
    { title: '配送公司', render: 'company' },
    { title: '货品', render: 'goods' },
    { title: '规格', index: 'goods.type' },
    { title: '终端', render: 'terminal' },
    {
      title: '余额',
      index: 'balance',
      key: 'balance',
      statistical: { type: 'sum', currency: false },
    },
    { title: '是否计业绩', index: 'is_performance', render: 'is_performance' },
  ];
  /** 医院预留新 */
  hospital_columns_new: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    {
      title: '所属公司',
      render: 'sys_company',
    },
    {
      title: '商业公司',
      index: 'company.name',
      render: 'company',
    },
    {
      title: '货品',
      index: 'goods.name',
      render: 'goods',
    },
    { title: '规格', index: 'goods.type' },
    {
      title: '可用金额',
      index: 'balance',
    },
  ];
  constructor(
    private _modal: NzModalRef,
    private _salereqService: SalereqService,
    private cacheService: CacheService,
    private _message: NzMessageService,
  ) { }

  ngOnInit(): void {
    this.immediate_discount = this.record.immediate_discount
    if (this.record.type != 2) {
      this.params = {
        sys_company_id: this.record.sys_company_id,
        dept_id: this.record.dept_id,
        operator_id: this.record.operator_id,
        customer_id: this.record.customer_id,
        have_balance: 1,
      }
      this.getSaleDiscountList()
      this.getHospitalReservationList()
      this.getHospitalReservationListNew()
    } else {
      this.params = {
        sale_request_id: this.record.id
      }
      this.getRetreatSaleDiscountList()
      this.getRetreatHospitalReservationList()
      this.getRetreatHospitalReservationListNew()
    }
    this.calculateTotalDiscount()
  }
  /** 销售折扣 */
  getSaleDiscountList() {
    this.loading = true
    let params = cloneDeep(this.params)
    this._salereqService.getSaleDiscountList(filterObjEmpty(params)).subscribe(res => {
      if (res.code === 0) {
        let data = res.data;

        // 判断this.saleChecked中的数据是否在res.data中存在
        data.forEach(item => {
          if (this.saleChecked.some(checkedItem => checkedItem.id === item.id)) {
            item.checked = true; // 如果存在，给res.data中的数据加上checked true
          }
        });

        this.saleDiscountData = data;
        this.saleDiscountCount = res.count;
        this.loading = false;
      }
    });
  }
  /** 医院预留 */
  getHospitalReservationList() {
    let params = cloneDeep(this.params)
    delete params.operator_id
    this.loading = true
    this._salereqService.getHospitalReservationList(filterObjEmpty(params)).subscribe(res => {
      if (res.code === 0) {
        let data = res.data;

        // 判断this.saleChecked中的数据是否在res.data中存在
        data.forEach(item => {
          if (this.hospitalChecked.some(checkedItem => checkedItem.id === item.id)) {
            item.checked = true; // 如果存在，给res.data中的数据加上checked true
          }
        });

        this.hospitalReservationData = data;
        this.hospitalReservationCount = res.count;
        this.loading = false;
      }
    });
  }

  /** 退单获取销售折扣 */
  getRetreatSaleDiscountList() {
    this.loading = true
    this._salereqService.getRetreatSaleDiscountList(filterObjEmpty(this.params)).subscribe(res => {
      if (res.code === 0) {
        let data = res.data;

        // 判断this.saleChecked中的数据是否在res.data中存在
        data.forEach(item => {
          if (this.saleChecked.some(checkedItem => checkedItem.id === item.id)) {
            item.checked = true; // 如果存在，给res.data中的数据加上checked true
          }
        });

        this.saleDiscountData = data;
        this.saleDiscountCount = res.count;
        this.loading = false;
      }
    });
  }
  /** 退单获取医院预留 */
  getRetreatHospitalReservationList() {
    this.loading = true
    this._salereqService.getRetreatHospitalReservationList(filterObjEmpty(this.params)).subscribe(res => {
      if (res.code === 0) {
        let data = res.data;

        // 判断this.saleChecked中的数据是否在res.data中存在
        data.forEach(item => {
          if (this.hospitalChecked.some(checkedItem => checkedItem.id === item.id)) {
            item.checked = true; // 如果存在，给res.data中的数据加上checked true
          }
        });

        this.hospitalReservationData = data;
        this.hospitalReservationCount = res.count;
        this.loading = false;
      }
    });
  }

  /** 医院预留新 */
  getHospitalReservationListNew() {
    let params = cloneDeep(this.params)
    params.delivery_company_id = this.record.delivery_company_id
    delete params.operator_id
    delete params.customer_id
    delete params.have_balance
    this.loading = true
    this._salereqService.getHospitalReservationListNew(filterObjEmpty(params)).subscribe(res => {
      if (res.code === 0) {
        let data = res.data;

        // 判断this.saleChecked中的数据是否在res.data中存在
        data.forEach(item => {
          if (this.hospitalCheckedNew.some(checkedItem => checkedItem.id === item.id)) {
            item.checked = true; // 如果存在，给res.data中的数据加上checked true
          }
        });

        this.hospitalReservationDataNew = data;
        this.retreatCount = res.count;
        this.loading = false;
      }
    });
  }

  /** 退单获取医院预留新 */
  getRetreatHospitalReservationListNew() {
    let params = cloneDeep(this.params)
    params.sale_request_id = this.record.id
    delete params.sys_company_id
    delete params.dept_id
    delete params.have_balance
    delete params.operator_id
    delete params.customer_id
    delete params.have_balance
    this.loading = true
    this._salereqService.getRetreatHospitalReservationListNew(filterObjEmpty(this.params)).subscribe(res => {
      if (res.code === 0) {
        let data = res.data;

        // 判断this.saleChecked中的数据是否在res.data中存在
        data.forEach(item => {
          if (this.hospitalCheckedNew.some(checkedItem => checkedItem.id === item.id)) {
            item.checked = true; // 如果存在，给res.data中的数据加上checked true
          }
        });

        this.hospitalReservationDataNew = data;
        this.retreatCount = res.count;
        this.loading = false;
      }
    });
  }

  isSelect(): boolean {
    return this.saleChecked.length > 0 || this.hospitalChecked.length > 0 || this.hospitalCheckedNew.length > 0
  }

  /**
   * 检查是否有选中项或满足折扣条件
   * @returns {boolean} 是否满足保存条件
   */
  isChecked(): boolean {
    const hasCheckedItems = [...this.saleChecked, ...this.hospitalChecked, ...this.hospitalCheckedNew].length > 0;
    const meetsDiscountCondition = this.record.type !== 2
      ? this.total_discount >= 0
      : this.total_discount <= 0;

    return hasCheckedItems || meetsDiscountCondition;
  }

  /**获取已选项余额合计 */
  getBalance(): number {
    let array = this.saleChecked.concat(
      ...[this.hospitalChecked, ...this.hospitalCheckedNew],
    );
    return array.reduce((acc, curr) => acc + parseFloat(curr.balance), 0);
  }

  /**
   * 计算总折扣金额
   * @returns {void}
   */
  calculateTotalDiscount(): void {
    const { sale_discount_total, immediate_discount } = this;
    const { discount_total } = this.record;
    if (this.record.type === 2 && immediate_discount > 0) {
      this._message.warning('退单只能输入负数');
      setTimeout(() => {
        this.immediate_discount = this.record.immediate_discount;
      });
      return;
    }
    this.total_discount = [sale_discount_total, immediate_discount, discount_total]
      .map(Number)
      .reduce((sum, current) => sum + current, 0);
  }
  /**
   * 折扣明细金额变更处理
   */
  changeSaleDiscountTotal(): void {
    const selectedItems = [...this.saleChecked, ...this.hospitalChecked, ...this.hospitalCheckedNew];
    const balance = this.getBalance();
    if (this.record.type === 2 && this.sale_discount_total > 0) {
      this._message.warning('退单只能输入负数');
      setTimeout(() => {
        this.sale_discount_total = 0;
      });
      return;
    }
    // 如果没有选中项,直接计算总折扣
    if (selectedItems.length === 0) {
      this.calculateTotalDiscount();
      return;
    }

    // 判断折扣金额是否超出余额限制
    const isExceedLimit = this.record.type === 2
      ? Math.abs(this.sale_discount_total) > Math.abs(balance)  // 退单使用绝对值判断
      : this.sale_discount_total > balance;  // 非退单直接判断

    if (isExceedLimit) {
      this._message.warning('折扣明细金额不能大于已勾选的余额');
      setTimeout(() => {
        this.sale_discount_total = balance;
      });
      return;
    }

    this.calculateTotalDiscount();
  }

  /**
   * 认款表格组件变更事件
   * @param {STChange} event
   */
  saleChange(event: STChange): void {
    if (event.type == 'checkbox') {
      this.saleChecked = event.checkbox;
      let array = this.saleChecked.concat(
        ...[this.hospitalChecked, ...this.hospitalCheckedNew],
      );
      this.sale_discount_total = Math.round((array.reduce((acc, curr) => acc + parseFloat(curr.balance), 0)) * 100) / 100;
    }
  }

  /**
   * 期初表格组件变更事件
   * @param {STChange} event
   */
  hospitalChange(event: STChange): void {
    if (event.type == 'checkbox') {
      this.hospitalChecked = event.checkbox;
      let array = this.hospitalChecked.concat(
        ...[this.saleChecked, ...this.hospitalCheckedNew],
      );
      this.sale_discount_total = Math.round((array.reduce((acc, curr) => acc + parseFloat(curr.balance), 0)) * 100) / 100;
    }
  }
  /**
   * 医院预留新表格组件变更事件
   * @param {STChange} event
   */
  hospitalChangeNew(event: STChange): void {
    if (event.type == 'checkbox') {
      this.hospitalCheckedNew = event.checkbox;
      let array = this.hospitalCheckedNew.concat(
        ...[this.saleChecked, ...this.hospitalChecked],
      );
      this.sale_discount_total = Math.round((array.reduce((acc, curr) => acc + parseFloat(curr.balance), 0)) * 100) / 100;
    }
  }
  clearParams(): void {
    delete this.params.type;
    delete this.params.is_performance;
    delete this.params.keyword;
  }
  //搜索
  searchFrom(tab) {
    if (tab === 'sale') {
      if (this.record.type != 2) {
        this.getSaleDiscountList()
      } else {
        this.getRetreatSaleDiscountList()
      }
    } else if (tab === 'ticket') {
      if (this.record.type != 2) {
        this.getHospitalReservationList()
      } else {
        this.getRetreatHospitalReservationList()
      }
    } else if (tab === 'retreat') {
      if (this.record.type != 2) {
        this.getHospitalReservationListNew()
      } else {
        this.getRetreatHospitalReservationListNew()
      }
    }
  }
  //重置
  searchReset(tab) {
    this.clearParams()
    if (tab === 'sale') {
      this.saleDiscountData = []
      this.saleDiscountCount = 0
      if (this.record.type != 2) {
        this.getSaleDiscountList()
      } else {
        this.getRetreatSaleDiscountList()
      }
    } else if (tab === 'ticket') {
      this.hospitalReservationData = []
      this.hospitalReservationCount = 0
      if (this.record.type != 2) {
        this.getHospitalReservationList()
      } else {
        this.getRetreatHospitalReservationList()
      }
    } else if (tab === 'retreat') {
      this.hospitalReservationDataNew = []
      this.retreatCount = 0
      if (this.record.type != 2) {
        this.getHospitalReservationListNew()
      } else {
        this.getRetreatHospitalReservationListNew()
      }
    }
  }
  /**
   * 提交
   */
  submit(): void {
    let sale_discount_ids = this.saleChecked.map(m => m.id)
    let ticket_discount_ids = this.hospitalChecked.map(m => m.id)
    let ticket_discount_ledger_ids = this.hospitalCheckedNew.map(m => m.id)
    let params: bindSaleDiscountForm = {
      sale_discount_ids,
      ticket_discount_ids,
      ticket_discount_ledger_ids,
      immediate_discount: (this.immediate_discount || 0).toString(),
      sale_discount_total: (this.sale_discount_total || 0).toString(),
    }
    this.loadingBtn = true
    this._salereqService.bindSaleDiscount(this.record.id, params).subscribe(res => {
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

  /** 根据类型返回对应中文 */
  getTab(type: string): string {
    const tabMap = {
      sale: '销售折扣',
      ticket: '医院预留(旧)',
      retreat: '商业票折(新)',
    }
    return tabMap[type] || '';
  }
}
