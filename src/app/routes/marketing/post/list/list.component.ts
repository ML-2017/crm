import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { MarketingPostEditComponent } from '../edit/edit.component';
import { CourierService } from '../../../../service/courier.service';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-marketing-post-list',
  templateUrl: './list.component.html',
  styleUrls: ['../post.less'],
})
export class MarketingPostListComponent extends TableBasis implements OnInit {
  url: string = '/express/record/list';
  searchSchema: SFSchema = {
    properties: {
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: { placeholder: '请输入客户名称' }
      },
      company_id: {
        type: 'string',
        title: '快递公司',
        ui: { 
          placeholder: '请选择快递公司',
          widget: 'select',
          allowClear: true,
          asyncData: () => this._courierService.getCourierOptions(),
        }
      },
      courier_no: {
        type: 'string',
        title: '快递单号',
        ui: { placeholder: '请输入快递单号' }
      },
      sender: {
        type: 'string',
        title: '寄件人',
        ui: { placeholder: '请输入寄件人' }
      },
      receiver: {
        type: 'string',
        title: '收件人',
        ui: { placeholder: '请输入收件人' }
      },
      address: {
        type: 'string',
        title: '收件人地址',
        ui: { placeholder: '请输入收件人地址' }
      },
      phone: {
        type: 'string',
        title: '收件人电话',
        ui: { placeholder: '请输入收件人电话' }
      },
      
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id', type: 'link', width: '60px', render: 'id', fixed: 'left' },
    { title: '客户', index: 'customer.name', render: 'customer' },
    { title: '快递公司', index: 'company.name' },
    { title: '快递单号', index: 'express_no', render: 'express' },
    { title: '寄件日期', sort: true, type: 'date', dateFormat: 'YYYY-MM-DD', index: 'mail_date' },
    { title: '寄件人', index: 'creator.name' },
    { title: '收件人', index: 'receiver' },
    { title: '收件人电话', index: 'phone' },
    { title: '收件人地址', index: 'address', render: 'address' },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '创建日期', sort: true, type: 'date', index:'created_at' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      acl: {
        ability: ['post.edit']
      },
      buttons: [
        { 
          iif: (item) => item._auth.edit,
          text: '编辑', 
          click: (record) => {
            this.modal.create(MarketingPostEditComponent, {record}, {size:'md'}).subscribe(() => this.reload());
          } 
        },
      ]
    }
  ];

  constructor(
    private _courierService: CourierService, 
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void { }

  /**
   * 新增
   */
  add(): void {
    this.modal
      .createStatic(MarketingPostEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }
  
  /**
   * 查看
   * @param {any} record 行数据
   */
  view(record: any): void {
    this.router.navigate(['/marketing/post', record.id], {queryParams: this.exportParams});
  }
  
  /**
   * 导入
   */
  import(): void {
    this.modal
      .createStatic(ImportFileComponent, { title: "快递信息", tempUrl: '/assets/download/postimport.xlsx', fileName: 'postimport', url: '/express/record/import' }, {size: 'sm'})
      .subscribe(() => this.st.reload());
  }

  /**
   * 导出
   */
  export(): void {}

  /** 删除 */
  remove() {
    let ids: number[] = this.getRowCheckIds();
    this._courierService.removeRecord(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
}
