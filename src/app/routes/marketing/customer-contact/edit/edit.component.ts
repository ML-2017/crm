import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { phone } from '../../../../utils/form-validator';
import { BaseForm } from '../../../base-form';
import { first, last } from 'lodash';
import { CustomerContactService } from '../../../../service/customer-contact.service';
import { ContactForm } from '../../../../interface/from.interface';
import { customerConfig } from '../../../../selects/customer.select';
import { tels, isEmail, idCard } from '../../../../utils/form-validator';

@Component({
  selector: 'app-marketing-custom-contact-edit',
  templateUrl: './edit.component.html',
})
export class MarketingCustomerContactEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      customer_id: { type: 'string', title: '客户' },
      name: { type: 'string', title: '联系人' },
      mobile: { type: 'string', title: '联系电话', description: '多个请用英文逗号隔开（注：发票收件人只可录入一个电话号码）' },
      duty: { type: 'string', title: '职务', enum: this.cacheService.getNone('ddl')['CONTACT.DUTY'] },
      sex: { type: 'string', title: '性别', enum: [{ label: '男', value: 1 }, { label: '女', value: 0 }] },
      sendto_district_id: { type: 'string', title: '送货地区', enum: this.cacheService.getNone('district') },
      contact_district_id: { type: 'string', title: '通信地区', enum: this.cacheService.getNone('district') },
      address: { type: 'string', title: '送货地址' },
      post_address: { type: 'string', title: '通信地址' },
      email: { type: 'string', title: '邮箱' },
      id_card: { type: 'string', title: '身份证号', format: 'id-card' },
      birthday: { type: 'string', title: '生日' },
      qq: { type: 'string', title: 'QQ' },
      phone: { type: 'string', title: '座机' },
      fax: { type: 'string', title: '传真' },
      dept: { type: 'string', title: '所属部门', enum: this.cacheService.getNone('ddl')['CONTACT.DEPT'] },
      charge: { type: 'string', title: '分管工作' },
      status: { type: 'string', title: '状态', enum: [{ label: '启用', value: 1 }, { label: '禁用', value: 0 }, { label: '锁定', value: 2 }], default: 1 },
      memo: { type: 'string', title: '备注', maxLength: 200 },
    },
    required: ['customer_id', 'name', 'mobile', 'duty'],
  };
  ui: SFUISchema = {
    '*': {
      grid: { span: 24 },
    },
    $customer_id: {
      widget: 'select-modal',
      placeholder: '请选择客户',
      config: customerConfig({ params: { favor: 1 }, attr: 'customer' }),
      change: (value: any[]) => {
        if (this.sf) {
          this.i.customer = first(value)
        }
      },
    },
    $name: {
      placeholder: '请填写联系人',
    },
    $sex: {
      placeholder: '请选择性别',
    },
    $mobile: {
      placeholder: '请填写联系电话',
      validator: tels,
    },
    $duty: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择职务',
      change: value => {
        this.setRequired(value);
      },
    },
    $address: {
      placeholder: '请填写送货地址',
    },
    $sendto_district_id: {
      widget: 'cascader',
      allowClear: true,
      showSearch: true,
      placeholder: '请选择送货地区',
    },
    $contact_district_id: {
      widget: 'cascader',
      allowClear: true,
      showSearch: true,
      placeholder: '请选择通信地区',
    },
    $post_address: {
      placeholder: '请填写通信地址',
    },
    $email: {
      placeholder: '请填写电子邮箱',
      validator: isEmail,
    },
    $id_card: {
      placeholder: '请填写身份证号',
      validator: idCard,
    },
    $birthday: {
      widget: 'date',
      placeholder: '请选择生日日期',
    },
    $qq: {
      placeholder: '请填写QQ号',
    },
    $phone: {
      placeholder: '请填写座机号',
      validator: phone,
    },
    $fax: {
      placeholder: '请填写传真',
      validator: phone,
    },
    $dept: {
      widget: 'select',
      allowClear: true,
      placeholder: '请选择部门',
    },
    $charge: {
      placeholder: '请填写分管工作',
    },
    $status: {
      widget: 'radio',
    },
    $memo: {
      placeholder: '请填写备注',
      widget: 'textarea',
      autosize: { minRows: 2, maxRows: 6 },
    },
  };

  constructor(
    private modal: NzModalRef,
    private _injector: Injector,
    private _customerContactService: CustomerContactService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._customerContactService.view(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          this.i.sendto_district_id = res.data.sendto_area_path;
          this.i.contact_district_id = res.data.contact_area_path;
          this.i.mobile = this.i.mobile.trim().replace(/\s/g, "")
          this.setRequired(res.data.duty)
        }
      });
    }
  }

  /** 设置必填 */
  setRequired(value): void {
    if (value == 14) {
      this.schema.required = ['customer_id', 'name', 'mobile', 'duty', 'id_card'];
    } else {
      this.schema.required = ['customer_id', 'name', 'mobile', 'duty'];
    }
    setTimeout(() => {
      const v = this.sf.value;
      this.sf.formData = v;
      this.sf.refreshSchema();
    });
  }

  /**
   * 提交
   * @param {ContactForm} value
   */
  save(value: ContactForm) {
    value.sendto_district_id = last(value.sendto_district_id);
    value.contact_district_id = last(value.contact_district_id);
    if (this.record.id > 0) {
      this._customerContactService.edit(this.record.id, value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._customerContactService.add(value).subscribe((res) => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
