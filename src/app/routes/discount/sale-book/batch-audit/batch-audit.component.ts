import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { NzModalRef } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { filterSysCompany } from '../../../../utils/utils';
import { DiscountService } from '../../../../service/discount.service';

@Component({
  selector: 'app-discount-sale-book-batch-audit',
  templateUrl: './batch-audit.component.html',
  styles: [`
    .type-tag {
        color: #ffffff;
        i {
          font-style: normal; font-size: 10px; margin-left: 6px; border-radius: 4px; padding: 1px 3px;
          &.back {
            background: #f5222d;
          }
          &.repair {
            background: #008dde;
          }
          &.barter {
            background: #ff9000;
          }
        }
      }
    `],
})
export class DiscountSaleBookBatchAuditComponent extends TableBasis implements OnInit {
  url: string = '';
  exportUrl: string = '/discount/sale/review/export';
  record: any
  @ViewChild('asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    {
      title: '所属公司', index: 'sys_company.name', filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '折扣类型', index: 'type_name' },
    {
      title: '状态', type: 'tag', index: 'status',
      tag: {
        0: { text: '未生效', color: '' },
        1: { text: '已生效', color: 'green' },
      },
      filter: {
        menus: [
          { text: '未生效', value: 0 },
          { text: '已生效', value: 1 },
        ],
        multiple: false,
      }
    },
    {
      title: '来源', index: 'source_type_name',
      filter: {
        key: 'source_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_DISCOUNT_DTL.SOURCE_TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '来源单号', index: 'main_id', render: 'main_id' },
    {
      title: '审批状态', index: 'main._flow.status_name', filter: {
        key: 'flow_status',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUA'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '业务员', render: 'operator' },
    { title: '金额', index: 'money', key: 'money', statistical: { type: 'sum', currency: false } },
    { title: '备注', index: 'remark' },
    { title: '创建日期', index: 'created_at' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '部门名称', index: 'dept', render: 'dept' }
  ];

  constructor(private _injector: Injector,
    private _discountService: DiscountService,
    private _modal: NzModalRef,
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    this.url = `/discount/sale/review/list`
  }

  /**
   * 判断是否能审核
   */
  canAudit(): boolean {
    return this.selectedRows.length > 0 && this.selectedRows.every(row => row.status === 0);
  }

  /**
   * 判断是否能弃审
   */
  canCancel(): boolean {
    return this.selectedRows.length > 0 && this.selectedRows.every(row => row.status === 1);
  }

  /**
 * 查看
 * @param {any} data 行数据
 */
  viewPage(data): void {
    this.router.navigate(['/marketing/salereq', data.main_id], { queryParams: this.exportParams });
    this._modal.destroy();
  }

  /**
   * 审核
   */
  confirm() {
    const ids: number[] = this.getRowCheckIds();
    this._discountService.confirmSaleDiscount(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /**
   * 弃审
   */
  cancel() {
    const ids: number[] = this.getRowCheckIds();
    this._discountService.cancelSaleDiscount(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
