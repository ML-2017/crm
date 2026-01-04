import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SFSchemaEnumType } from '@delon/form';
import { BusinessManageForm } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { keys } from 'lodash';
import { MainDataService } from '../../../../service/main-data.service';

@Component({
  selector: 'app-industry-terminal-edit',
  templateUrl: './edit.component.html',
  styleUrls: [],
})
export class MainDataBusinessManageEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  title: string;
  isView: boolean;
  validateForm: FormGroup;

  /** 省市区县 */
  district: SFSchemaEnumType[] = this.cacheService.getNone('district');

  constructor(
    private modal: NzModalRef,
    private _mainDataService: MainDataService,
    private _injector: Injector,
    private fb: FormBuilder,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      name: [null], // 商业公司名称
      code: [null], // 商业公司ERP编码
      region: [null], // 省市区县
      contract_expire_day: [null], // 合同有效期

      licence_no: [null], // 医疗机构执业许可证
      licence_expire_day: [null], // 许可证有效期至
      gsp_no: [null], // GSP编号
      gsp_no_expire_day: [null], // GSP证书有效期至

      artificial_person: [null], // 法人
      sale_area: [null], // 销售区域
      finance_chief: [null], // 财务负责人
      finance_chief_tel: [null], // 财务联系电话
      invoice_title: [null], // 开票名称
      scc_no: [null], // 纳税人识别号
      bank: [null], // 开户行
      bank_account: [null], // 银行账号
      invoice_address: [null], // 地址
      invoice_tel: [null], // 电话
      consignee: [null], // 收货人
      consignee_tel: [null], // 收货人电话
      warehouse_liaison: [null], // 仓库联系人
      warehouse_liaison_tel: [null], // 仓库联系人电话
      warehouse_address: [null], // 仓库地址

      short_name_of_express: [null], // 物流标签公司简称
      is_print_of_express: [1], // 是否打印物流标签
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      if (this.isView) {
        this.setFormDisabledItems(this.validateForm, keys(this.validateForm.value), this.isView);
      } else {
        this.setFormDisabledItems(this.validateForm, ['name', 'code'], this.isView);
      }
      this._mainDataService.businessManageview(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          const data = res.data;
          this.validateForm.patchValue({
            name: data.name, // 商业公司名称
            code: data.code, // 商业公司ERP编码
            region: [data.province_id || null, data.city_id || null, data.district_id || null], // 省市区县
            contract_expire_day: data.contract_expire_day, // 合同有效期

            licence_no: data.licence_no, // 医疗机构执业许可证
            licence_expire_day: data.licence_expire_day, // 许可证有效期至
            gsp_no: data.gsp_no, // GSP编号
            gsp_no_expire_day: data.gsp_no_expire_day, // GSP证书有效期至

            artificial_person: data.artificial_person, // 法人
            sale_area: data.sale_area, // 销售区域
            finance_chief: data.finance_chief, // 财务负责人
            finance_chief_tel: data.finance_chief_tel, // 财务联系电话
            invoice_title: data.invoice_title, // 开票名称
            scc_no: data.scc_no, // 纳税人识别号
            bank: data.bank, // 开户行
            bank_account: data.bank_account, // 银行账号
            invoice_address: data.invoice_address, // 地址
            tel: data.tel, // 电话
            consignee: data.consignee, // 收货人
            consignee_tel: data.consignee_tel, // 收货人电话
            warehouse_liaison: data.warehouse_liaison, // 仓库联系人
            warehouse_liaison_tel: data.warehouse_liaison_tel, // 仓库联系人电话
            warehouse_address: data.warehouse_address, // 仓库地址

            short_name_of_express: data.short_name_of_express, // 物流标签公司简称
            is_print_of_express: data.is_print_of_express, // 是否打印物流标签
          });
        }
      });
    }
  }

  /**
   * 提交表单
   * @param {BusinessManageForm} value
   */
  submitForm(value: BusinessManageForm) {
    value.province_id = value['region'][0];
    value.city_id = value['region'][1];
    value.district_id = value['region'][2];
    value.contract_expire_day = value.contract_expire_day ? this.formatDate(value.contract_expire_day, 'YYYY-MM-DD') : null;
    value.licence_expire_day = value.licence_expire_day ? this.formatDate(value.licence_expire_day, 'YYYY-MM-DD') : null;
    value.gsp_no_expire_day = value.gsp_no_expire_day ? this.formatDate(value.gsp_no_expire_day, 'YYYY-MM-DD') : null;
    delete value['region'];
    if (this.record.id > 0) {
      this._mainDataService.businessManageEdit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._mainDataService.businessManageAdd(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close(e) {
    e.preventDefault();
    this.modal.destroy();
  }
}
