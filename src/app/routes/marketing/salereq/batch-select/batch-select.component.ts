import { Component, OnInit, Injector, HostBinding } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn, STData } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SalereqService } from '../../../../service/salereq.service';
import { MarketingSalereqOrderOccupancyListComponent } from '../order-occupancy-list/order-occupancy-list.component';

@Component({
  selector: 'app-marketing-salereq-batch-select',
  templateUrl: './batch-select.component.html',
})
export class MarketingSalereqBatchSelectComponent extends TableBasis
  implements OnInit {
  url: string = '/goods/stock/select';
  params: any = {};
  record: any = {};
  mainData: any = {};
  type: string
  batchsList: any[] = []
  red_border = '1px solid red'
  @HostBinding('class.salereq-batch-select')
  columns: STColumn[] = [
    { title: '仓库编码', index: 'stocode' },
    { title: '仓库名称', index: 'stoname' },
    { title: '物料编码', index: 'materialcode' },
    { title: '物料名称', index: 'materialname', iif: () => this.type == 'conference' },
    { title: '规格型号', index: 'materialtype', iif: () => this.type == 'conference' },
    { title: '单位', index: 'material.unit', iif: () => this.type == 'conference' },
    { title: '批号', index: 'vbatchcode', render: 'batch' },
    { title: '拼箱标识', index: 'vfree5', iif: () => this.type == 'salereq' },
    { title: '备注', index: 'vdef2', render: 'vdef2', iif: () => this.type == 'salereq' },
    {
      title: '生产日期',
      index: 'dproducedate',
      render: 'dproducedate',
    },
    { title: '失效日期', index: 'dvalidate', render: 'dvalidate' },
    { title: '剩余用量', index: 'usable_quantity', iif: () => this.type == 'salereq' },
    { title: '现存量', index: 'onhandnum' },
    { title: '可用量', index: 'atpnum' },
    {
      title: '订单占用', type: 'link', index: 'order_usage', iif: () => this.type == 'salereq',
      click: (record: STData) => {
        console.log(this.mainData)
        let params = {
          material_id: this.deepGet(record, 'material.id'),
          storehouse_id: this.deepGet(record, 'storehouse.id'),
          vbatchcode: record.vbatchcode,
          vfree5: record.vfree5,
          sys_company_id: this.deepGet(record, 'organize.sys_company_id'),
          sale_request_id: this.mainData.id,
        };
        this.modal.create(
          MarketingSalereqOrderOccupancyListComponent,
          { record: params },
          { size: 1400 },
        ).subscribe(() => { });
      }
    },
    { title: '包销锁定', index: 'allocation_usage', iif: () => this.type == 'salereq' },
    { title: '数量', render: 'fhQuantity', fixed: 'right', width: '120px' },
  ];

  constructor(
    private _injector: Injector,
    private _modal: NzModalRef,
    public salereqService: SalereqService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.getDtlBatchs()
    this.STConfig.page.show = false;
  }


  /**
   * 明细响应数据预处理函数钩子
   * @param {STData[]} data
   * @returns {STData[]}
   */
  resprocessCallback(data: STData[]): STData[] {
    data.forEach(element => {
      this.batchsList.forEach(batch => {
        if (element.id == batch.stock_id && !batch.deleted_at) {
          //判断element.usable_quantity 剩余可用量 跟batch.quantity 取小
          element.quantity = Math.min(Number(element.usable_quantity), Number(batch.quantity))
        }
      });
    });
    return data
  }


  /**
   * 获取批号
   */
  getDtlBatchs() {
    let params = {
      sale_request_dtl_id: this.record.id,
      with_trashed: this.mainData.flow_status > 1 ? 0 : 1,
      pi: 1,
      ps: 2000
    }
    this.salereqService.getDtlBatchs(params).subscribe(res => {
      if (res.code === 0) {
        this.batchsList = res.data
      }
    });
  }

  /**
   * 计算发货数量列总和
   * @returns {number}
   */
  get countFhQuantityTotal(): any {
    const quantitys: number[] = this.st._data
      .map(v => v.quantity)
      .filter(v => !!v);
    if (quantitys.length > 0) {
      return quantitys.reduce((prev, curr) => prev + curr);
    }
    return false
  }

  /**
 * 判断是否可用
 * @returns {number}
 */
  get isUsable(): any {
    let notList = []
    this.st._data.forEach(ele => {
      if (ele.quantity > ele.usable_quantity) {
        notList.push(ele)
      }
    });
    if (notList.length > 0) {
      return true
    }
    return false
  }

  //发货数量回调
  usableQuantityChange(value, item) {
    if (this.type == 'salereq') {
      const list = this.st._data;
      const sameList = list.filter(ele => ele.stoname.includes('拼箱') && ele.vfree5 === item.vfree5);

      if (sameList.length > 0) {
        list.forEach((ele, idx) => {
          if (sameList.some(sameItem => sameItem.id === ele.id)) {
            setTimeout(() => {
              this.st.setRow(idx, { quantity: value > 0 ? Number(ele.usable_quantity) : 0 });
            }, 100);
          }
        });
      }
    }
  }

  save(): void {
    if (this.type == 'salereq') {
      const params = {
        sale_request_dtl_id: this.record.id,
        batches: this.st._data
          .filter(v => v.quantity)
          .map(m => ({ id: m.id, quantity: m.quantity })),
      };
      this.salereqService.addDtlBatchs(params).subscribe(res => {
        if (res.code === 0) {
          this._modal.close(true);
        }
      });
    } else {
      const params = {
        batch_list: this.st._data
          .filter(v => v.quantity)
          .map(m => ({
            conferences_id: this.record.id, material_id: this.deepGet(m, 'material.id'),
            material_num: m.quantity, storehouse_id: this.deepGet(m, 'storehouse.id')
          }))
      }
      this.salereqService.addConferencesMaterialBatchs(params).subscribe(res => {
        if (res.code === 0) {
          this._modal.close(true);
        }
      });
    }

  }

  close() {
    this._modal.destroy();
  }
}
