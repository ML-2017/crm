import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SFSchemaEnumType } from '@delon/form';
import { BusinessManageForm } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { keys } from 'lodash';
import { MainDataService } from '../../../../service/main-data.service';
import { NzMessageService } from 'ng-zorro-antd';
import { mergeAttribute } from '../../../../utils/utils';

@Component({
  selector: 'app-industry-terminal-delivery',
  templateUrl: './delivery.component.html',
  styleUrls: ['./delivery.component.less'],
})
export class MainDataBusinessManageDeliveryComponent extends BaseForm
  implements OnInit {
  record: any = {};
  title: string;
  isView: boolean;
  values: string[] | null = null;
  isLoadingOne = false;
  /** 省市区县 */
  district: SFSchemaEnumType[] = this.cacheService.getNone('district');
  isEdit: any = false;
  formData: any = {
    delivery_company_id: null, //公司id
    original_list: [{ original_item: [] }],
    scope_list: [
      {
        province_id: null, // 省
        city_id: null, // 市
        district_id: null, //区
      },
    ],
  };

  constructor(
    private modal: NzModalRef,
    private _mainDataService: MainDataService,
    private _injector: Injector,
    private fb: FormBuilder,
    private _message: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.formData.delivery_company_id = this.record.id;
    let params = {
      delivery_company_id: this.record.id,
    };
    this._mainDataService.getScope(params).subscribe(res => {
      if (res.code === 0) {
        if (res.data.length > 0) {
          this.formData.original_list.splice(0, 1);
          this.formData.scope_list.splice(0, 1);
          let itemData = res.data;
          itemData.forEach(ele => {
            ele.list = [];
            ele.list.push(ele.province_id);
            if (ele.city_id > 0) ele.list.push(ele.city_id);
            if (ele.district_id > 0) ele.list.push(ele.district_id);
            this.formData.original_list.push({ original_item: ele.list });
          });
          res.data.forEach(ele => {
            if (ele.city_id == 0) ele.city_id = null;
            if (ele.district_id == 0) ele.district_id = null;
            this.formData.scope_list.push(ele);
          });
          this.isEdit = true;
        }
      }
    });
  }
  close() {
    this.modal.destroy();
  }
  onChanges(values: string[], idx): void {
    console.log(values);
    if (values.length == 1) {
      this.formData.scope_list[idx].province_id = values[0];
      this.formData.scope_list[idx].city_id = null;
      this.formData.scope_list[idx].district_id = null;
    }
    if (values.length == 2) {
      this.formData.scope_list[idx].province_id = values[0];
      this.formData.scope_list[idx].city_id = values[1];
      this.formData.scope_list[idx].district_id = null;
    }
    if (values.length == 3) {
      this.formData.scope_list[idx].province_id = values[0];
      this.formData.scope_list[idx].city_id = values[1];
      this.formData.scope_list[idx].district_id = values[2];
    }
  }
  delete(item) {
    const index = this.formData.original_list.indexOf(item);
    if (index !== -1) {
      this.formData.original_list.splice(index, 1);
      this.formData.scope_list.splice(index, 1);
    }
  }
  add() {
    this.formData.original_list.push({ original_item: [] });
    this.formData.scope_list.push({
      province_id: null, // 省
      city_id: null, // 市
      district_id: null, //区
    });
  }
  save() {
    this.formData.scope_list.forEach((ele, index) => {
      if (!ele.province_id) {
        this.formData.scope_list.splice(index, 1);
        this.formData.original_list.splice(index, 1);
      }
    });
    this.isLoadingOne = true;
    if (this.isEdit) {
      this._mainDataService.editScope(this.formData).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
          this.isLoadingOne = false;
        }
      });
    } else {
      this._mainDataService.addScope(this.formData).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
          this.isLoadingOne = false;
        }
      });
    }

  }
}
