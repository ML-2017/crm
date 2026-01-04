import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';
import { BasisGoodsInfoBusinessWhiteAddComponent } from '../business-white-add/business-white-add.component';
import { GoodsService } from '../../../../service/goods.service';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';
@Component({
  selector: 'app-basis-dept-goods-business-white',
  templateUrl: './business-white.component.html',
})
export class BasisGoodsInfoBusinessWhiteComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  exportUrl: string = '';
  searchSchema: SFSchema = {
    properties: {
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '商业公司名称', index: 'delivery_company.name' },
    { title: '发票类型', index: 'delivery_company.invoice_type_name' },
    { title: '停用日期', index: 'delivery_company.end_date' },
    { title: '创建人', index: 'creator.name' },
    { title: '创建时间', index: 'created_at' },

  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef,
    private _goodsService: GoodsService,
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    this.url = `/goods/dg/company/list?dept_goods_id=${this.record.id}&sys_company_id=${this.deepGet(this.record, 'goods.sys_company_id')}`
    this.exportUrl = `/goods/dg/company/export/${this.record.id}`

  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(BasisGoodsInfoBusinessWhiteAddComponent, { i: { dept_goods_id: this.record.id }, sys_company_id: this.deepGet(this.record, 'goods.sys_company_id') }, { size: 800 })
      .subscribe(() => this.reload());
  }
  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._goodsService.removeGoodDgCompany(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  /**关闭 */
  close() {
    this.nzmodal.close(true);
  }
  /** 导入 */
  import(): void {
    this.modal.createStatic(ImportFileComponent,
      {
        title: `${this.record.business_type == 1 ? '白名单信息' : '黑名单信息'}`,
        fileName: `${this.record.business_type == 1 ? '白名单' : '黑名单'}导入模板`,
        url: `/goods/dg/company/import_black_white/${this.record.id}`,
        tempUrl: '/goods/dg/company/download_black_white_tpl',
        tempParams: {},
        showResult: true,
        resultParams: {
          successTitle: `${this.record.business_type == 1 ? '白名单' : '黑名单'}信息导入成功`,
          failTitle: `${this.record.business_type == 1 ? '白名单' : '黑名单'}信息导入失败`,
          downloadTitle: `失败${this.record.business_type == 1 ? '白名单' : '黑名单'}信息`,
          url: '',
        },
      },
      {
        size: 'sm'
      }).subscribe(() => this.reload());
  }
}
