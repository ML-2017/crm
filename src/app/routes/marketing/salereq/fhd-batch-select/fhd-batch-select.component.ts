import { Component, OnInit, Injector, HostBinding } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn, STData } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SalereqService } from '../../../../service/salereq.service';
import { format } from 'date-fns';

@Component({
  selector: 'app-marketing-salereq-fhd-batch-select',
  templateUrl: './fhd-batch-select.component.html',
})
export class MarketingSalereqFhdBatchSelectComponent extends TableBasis
  implements OnInit {
  url: string = '';
  sale_request_type: number;
  dateRange: any
  params: any = {
    sale_date_from: '',
    sale_date_to: '',
    goods_batch: '',
  };
  record: any = {};
  mainData: any = {};
  @HostBinding('class.salereq-batch-select')
  columns: STColumn[] = [
    { title: 'uniqid', index: 'unique_id' },
    { title: '销售日期', type: 'date', index: 'sale_date' },
    { title: '货品名称', index: 'goods_name' },
    { title: '货品规格', index: 'goods_spec' },
    { title: '货品批号', index: 'goods_batch' },
    { title: '销售数量', index: 'sale_number' },
    { title: '已使用数量', index: 'used_quantity' },
    { title: '可使用数量', index: 'available_quantity' },
    { title: '本单使用数量', render: 'quantity', fixed: 'right', width: '120px' },
  ];

  constructor(
    private _injector: Injector,
    private _modal: NzModalRef,
    public salereqService: SalereqService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.STConfig.page.show = false;
    this.url = `/alias/flow_record/selectBySaleRequestDtlId/${this.record.id}?ps=999`
    this.defaultDate()
  }

  //默认年月日的方法 函数
  defaultDate(): any {
    const startDate = new Date();
    startDate.setDate(1);
    const endDate = new Date();
    endDate.setDate(0);
    endDate.setMonth(endDate.getMonth() + 1);
    this.dateRange = [format(startDate, 'YYYY-MM-DD'), format(endDate, 'YYYY-MM-DD')]
    this.params.sale_date_from = format(startDate, 'YYYY-MM-DD')
    this.params.sale_date_to = format(endDate, 'YYYY-MM-DD')
  }


  /**
 * 明细响应数据预处理函数钩子
 * @param {STData[]} data
 * @returns {STData[]}
 */
  resprocessCallback(data: STData[]): STData[] {
    data.forEach(element => {
      element.available_quantity = Number(element.available_quantity)
      element.quantity = 0
    });
    return data
  }

  minNumber(available_quantity: number): number {
    if (this.sale_request_type === 2) {
      return available_quantity;
    } else {
      // 非退单，最小数量为0
      return 0;
    }
  }

  maxNumber(available_quantity: number): number {
    if (this.sale_request_type === 2) {
      // 退单，最大数量为0
      return 0;
    } else {
      // 非退单，最大数量为available_quantity
      return available_quantity;
    }
  }

  /**
   * 计算本单使用数量列总和
   * @returns {number}
   */
  get countQuantityTotal(): any {
    const quantitys: number[] = this.st._data
      .map(v => v.quantity)
      .filter(v => !!v);
    if (quantitys.length > 0) {
      return quantitys.reduce((prev, curr) => prev + curr);
    }
    return 0
  }

  /**获取数据中本单使用数量大于0的数据数组  并且生成新的数组格式 [{unique_id:1,quantity:1},{unique_id:2,quantity:2}] */
  get dataList(): any[] {
    if (this.sale_request_type === 2) {
      return this.st._data.filter(v => v.quantity < 0).map(m => ({ unique_id: m.unique_id, quantity: m.quantity }))
    } else {
      return this.st._data.filter(v => v.quantity > 0).map(m => ({ unique_id: m.unique_id, quantity: m.quantity }))
    }
  }

  save(): void {
    let params = {
      quantity: this.countQuantityTotal,
      alias_flow_records: this.dataList
    }
    this._modal.close(params);
  }

  onChangeDate(value) {
    this.params.sale_date_from = format(value[0], 'YYYY-MM-DD')
    this.params.sale_date_to = format(value[1], 'YYYY-MM-DD')
  }
  searchFrom() {
    this.params.pi = 1
    this.reload()
  }
  reset() {
    this.params.goods_batch = ''
    this.defaultDate()
    this.params.pi = 1
    this.reload()
  }
  close() {
    this._modal.destroy();
  }
}
