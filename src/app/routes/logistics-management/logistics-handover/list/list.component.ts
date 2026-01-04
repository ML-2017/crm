import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { cloneDeep, groupBy } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { LogisticsManagementPrintHandoverComponent } from '../print/print.component';
import { LogisticsManagementService } from '../../../../service/logistics-management.service';
import { LogisticsManagementHandoverCheckSingle } from '../print/handover-check-single';
@Component({
  selector: 'app-logistics-management-logistics-handover-list',
  templateUrl: './list.component.html',
  styleUrls: [],
  providers: [FullSpinService],
})
export class LogisticsManagementLogisticsHandoverListComponent extends TableBasis implements OnInit {
  url: string = '/express/label/sale-request-express';
  exportUrl: string = '/express/label/sale-request-express/export';
  printLoading: boolean = false;
  searchSchema: SFSchema = {
    properties: {
      express_company_name: {
        type: 'string',
        title: '物流公司',
        ui: {
          placeholder: '请输入物流公司',
        }
      },
      express_label_id: {
        type: 'string',
        title: '物流标签ID',
        ui: {
          placeholder: '请输入物流标签ID',
        }
      },
      delivery_method: {
        type: 'string',
        title: '送货方式',
        ui: { widget: 'select', placeholder: '请选择送货方式' },
        enum: this.cacheService.getNone('ddl')['EXPRESS_LABEL.DELIVERY_METHOD'],
      },
      delivery_fee_payer: {
        type: 'string',
        title: '送货费支付方',
        ui: { widget: 'select', placeholder: '请选择送货费支付方' },
        enum: this.cacheService.getNone('ddl')['EXPRESS_LABEL.DELIVERY_FEE_PAYER'],
      },
      outbound_at_from: {
        type: 'string',
        title: '出库日期',
        ui: {
          widget: 'date',
          end: 'outbound_at_to',
          format: 'YYYY-MM-DD',
        }
      },
      outbound_at_to: {
        type: 'string',
        title: '出库日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD'
        },
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单ID',
        ui: {
          placeholder: '请输入销售申请单ID',
        }
      },
      sendto_name: {
        type: 'string',
        title: '收货人',
        ui: {
          placeholder: '请输入收货人',
        }
      },
      goods_class_name: {
        type: 'string',
        title: '品名',
        ui: {
          placeholder: '请输入品名',
        }
      }
    }
  };
  columns: STColumn[] = [
    { title: '物流公司', index: 'short_name' },
    { title: '物流标签ID', index: 'express_label_id' },
    { title: '标签总件数', index: 'amount' },
    { title: '送货方式', index: 'delivery_method_text' },
    { title: '送货费支付方', index: 'delivery_fee_payer_text' },
    { title: '销售申请单ID', index: 'sale_request_id' },
    { title: '收货人', index: 'sendto_name' },
    { title: '收货地址', index: 'sendto_address', render: 'sendto_address' },
    { title: '收货电话', index: 'sendto_phone' },
    { title: '品名', index: 'goods_class_name' },
    { title: '件数', index: 'amount_sum', key: 'amount_sum', statistical: { type: 'sum', currency: false } },
  ];

  constructor(
    private _injector: Injector,
    public fullSpinService: FullSpinService,
    private _logisticsManagementService: LogisticsManagementService,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  // 打印模板
  printTpl() {
    this.printLoading = true;
    this.fullSpinService.createOpen();
    const params = cloneDeep(this.exportParams);
    params.ps = 999;
    this._logisticsManagementService.getLogisticsHandoverList(params).subscribe(res => {
      if (res.code === 0) {
        this.fullSpinService.close();
        const data = res.data;
        const newData: any[] = [];

        data.forEach(item => {
          const shortName = item.short_name;
          const index = newData.findIndex(m => m.name === shortName);

          // 确保 amount_sum 是数字（防止非数字导致累加错误），向上取整保留两位小数
          const itemQuantity = Math.ceil((Number(item.amount_sum) || 0) * 100) / 100;

          if (index === -1) {
            // 新分组：初始化合计为当前 item 的 amount_sum
            newData.push({
              name: shortName,
              list: [item],
              totalQuantity: itemQuantity  // 新增：当前分组的件数合计
            });
          } else {
            // 已有分组：累加 quantity 到合计
            newData[index].list.push(item);
            newData[index].totalQuantity += itemQuantity;
          }
        });

        this.modal
          .createStatic(
            LogisticsManagementHandoverCheckSingle,
            {
              printTplClass: LogisticsManagementPrintHandoverComponent,
              title: '物流交接单',
              data: newData,
              columns: [
                { title: '销售申请单ID', index: 'sale_request_id', width: '100px' },
                { title: '收货人', index: 'sendto_name' },
                { title: '收货地址', index: 'sendto_address' },
                { title: '收货电话', index: 'sendto_phone' },
                { title: '品名', index: 'goods_class_name' },
                { title: '件数', index: 'amount_sum' },
              ],
            },
            { size: 1200 },
          )
          .subscribe(() => { });
      }
      this.printLoading = false;
    });
  }
}
