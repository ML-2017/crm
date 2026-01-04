import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { MarketingCustomerContactEditComponent } from '../edit/edit.component';
import { MarketingCustomerContactChangeLogComponent } from '../change-log/change-log.component';
import { CustomerContactService } from '../../../../service/customer-contact.service';

@Component({
  selector: 'app-marketing-customer-contact',
  templateUrl: './customer-contact.component.html',
})
export class MarketingCustomerContactComponent extends TableBasis implements OnInit {
  url: string = '/contact/list';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入ID',
        },
      },
      customer_id: {
        type: 'string',
        title: '客户ID',
        ui: {
          placeholder: '请输入客户ID',
        },
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: {
          placeholder: '请输入客户名称',
        },
      },
      name: {
        type: 'string',
        title: '联系人',
        ui: {
          placeholder: '请输入联系人',
        },
      },
      duty: {
        type: 'string',
        title: '职务',
        enum: this.cacheService.getNone('ddl')['CONTACT.DUTY'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择职务',
        }
      },
      mobile: {
        type: 'string',
        title: '联系电话',
        ui: {
          placeholder: '请输入联系电话',
        },
      },
      has_change: {
        type: 'string',
        title: '变更记录',
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择变更记录'
        },
        enum: [
          { label: '有', value: 1 },
          { label: '无', value: 0 },
        ],
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    { title: '客户', render: 'customer' },
    { title: '客户省市', render: 'region' },
    { title: '业务省份', index: 'customer.province_name' },
    { title: '职务', index: 'duty_name' },
    { title: '联系人', index: 'name' },
    { title: '联系电话', index: 'mobile' },
    { title: '送货地区', index: 'sendto_area' },
    { title: '送货地址', index: 'address', render: 'address' },
    { title: '通信地区', index: 'contact_area' },
    { title: '通信地址', index: 'post_address', render: 'post_address' },
    { title: '邮箱', index: 'email' },
    { title: '创建人', render: 'creator' },
    { title: '最后修改人', render: 'updater' },
    {
      title: '状态',
      index: 'status',
      type: 'tag',
      tag: {
        0: { text: '禁用', color: 'red' },
        1: { text: '正常', color: 'green' },
        2: { text: '锁定', color: 'orange' },
      },
      filter: {
        menus: [{ text: '正常', value: 1 }, { text: '禁用', value: 0 }, { text: '锁定', value: 2 }],
        multiple: false,
      },
    },
    {
      title: '操作',
      fixed: 'right',
      className: 'text-center text-nowrap',
      width: '0px',
      acl: {
        ability: ['contact.edit']
      },
      buttons: [
        {
          // iif: (item) => item._auth.edit,
          text: item => `变更记录(${item.change_count ? item.change_count : 0})`,
          click: (record) => {
            this.modal.create(MarketingCustomerContactChangeLogComponent, { record }, { size: 1200 }).subscribe(() => this.reload());
          }
        },
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(MarketingCustomerContactEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _customerContactService: CustomerContactService,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add() {
    this.modal
      .createStatic(MarketingCustomerContactEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._customerContactService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
