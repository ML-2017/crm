import { Component, OnInit, Injector, ViewChild, TemplateRef } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { clone } from 'lodash';
import { NzModalService } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { SFSchemaEnumType } from '@delon/form';
import { RegionService } from '../../../../service/region.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-basis-region-district',
  templateUrl: './district.component.html',
})
export class BasisRegionDistrictComponent extends TableBasis implements OnInit {
  url: string = `/district/list`;
  /**
   * 验证表单
   */
  validateForm: FormGroup;
  /**
   * 当前编辑时ID
   */
  eidtId: number = null;
  /**
   * 当前省/市IDS
   */
  cascaderChangeValue: number[];
  /**
   * 省份数据
   */
  cascaderOptions: SFSchemaEnumType[];

  @ViewChild('districtForm', {static: false}) districtForm: TemplateRef<any>;
  @ViewChild('districtFooter', {static: false}) districtFooter: TemplateRef<any>;

  searchSchema: SFSchema = {
    properties: {
      no: {
        type: 'string',
        title: '编号',
        ui: {
          placeholder: '请输入编号',
        }
      },
      name: {
        type: 'string',
        title: '名称',
        ui: {
          placeholder: '请输入',
        }
      },
      cascader: {
        type: 'string',
        title: '省/市',
        ui: {
          placeholder: '请选择省/市',
          widget: 'cascader',
          allowClear: true,
          asyncData: (node) => this._region.getCityCascadeOptions().toPromise().then((data) => {
            node.children = data;
          }),
        },
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id' },
    { title: '编码', index: 'no' },
    { title: '名称', index: 'name' },
    { title: '所属市区', index: 'city_name' },
    { title: '所属省份', index: 'province_name' },
    {
      title: '操作',
      acl: {
        ability: ['district.edit']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          type: 'none',
          click: (reload) => {
            this.validateForm.get('city_id').setValue([reload.province_id, reload.city_id]);
            this.validateForm.get('no').setValue(reload.no);
            this.validateForm.get('name').setValue(reload.name);
            this.eidtId = reload.id;
            this.cascaderOptions = this.cacheService.getNone('city');
            this._modalService.create({
              nzTitle: '编辑县区',
              nzContent: this.districtForm,
              nzFooter: this.districtFooter,
            });
          }
        },
      ]
    }
  ];

  constructor(
    private _region: RegionService,
    private _injector: Injector,
    private _modalService: NzModalService,
    private fb: FormBuilder) {
    super(_injector);
  }

  ngOnInit() {
    this.validateForm = this.fb.group({
      no: [ null, [ Validators.required, Validators.minLength(1), Validators.maxLength(20) ] ],
      name: [ null, [ Validators.required, Validators.minLength(1), Validators.maxLength(20) ] ],
      city_id: [ null, [ Validators.required ] ],
    });
  }

  add() {
    this.eidtId = null;
    this.cascaderOptions = this.cacheService.getNone('city');
    this._modalService.create({
      nzTitle: '新增县区',
      nzContent: this.districtForm,
      nzFooter: this.districtFooter,
    });
  }

  /**
   * 删除多少
   * @param {string} ids 以逗号分割
   */
  batchRemove(): void {
    const ids: number[] = this.selectedRows.map(item => item.id);
    this._region.batchRemoveDistrict(ids).subscribe((res) => {
      this.reload();
    });
  }

  /**
   * 新增/编辑表单
   */
  submitForm(): void {
    const param = clone(this.validateForm.value);
    if (this.validateForm.value && this.validateForm.value.city_id && this.validateForm.value.city_id.length) {
      param.city_id = this.validateForm.value.city_id[this.validateForm.value.city_id.length - 1];
    }

    if (this.eidtId == null) {
      this._region.addDistrict(param).subscribe((res) => {
        if (res.code === 0) {
          this.validateForm.reset();
          this._modalService.closeAll();
          this.reload();
        }
      });
    } else {
      this._region.eidtDistrict(this.eidtId, param).subscribe((res) => {
        if (res.code === 0) {
          this.validateForm.reset();
          this._modalService.closeAll();
          this.reload();
        }
      });
    }
  }

  /**
   * 重置添加省份表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.validateForm.reset();
  }

  /**
   * 城市级联值发生改变时回调
   * @param {number[]} item
   */
  cascaderChange(item: number[]): void {
    this.cascaderChangeValue = item;
  }

  /**
     * 重写搜索
     * @param {Object} item
     */
    searchFrom(item): void {
      const cascader = item['cascader'];
      if (cascader && cascader[1]) {
        item['city_id'] = cascader[cascader.length - 1];
      } else if (cascader && cascader[0]) {
        item['province_id'] = cascader[0];
        if (this.params['city_id']) {
          delete(this.params['city_id']);
        }
      }
      delete(item['cascader']);
      this.params = Object.assign({}, this.params, item);
      this.st.reset(this.params);
  }

  /** 高级查询回调 */
  advancedCall(params): void {
    const customParams = params.cascader ? {province_id: params.cascader[0], city_id: params.cascader[1]} : {};
    delete params.cascader;
    this.advancedQueryParams = Object.assign(params, customParams);
  }
}
