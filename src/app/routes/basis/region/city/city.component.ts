import { Component, OnInit, Injector, ViewChild, TemplateRef } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { NzModalService } from 'ng-zorro-antd';
import { RegionService } from '../../../../service/region.service';
import { TableBasis } from '../../../table-basis';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SFSchemaEnumType } from '@delon/form';
import { of } from 'rxjs';

@Component({
  selector: 'app-basis-region-city',
  templateUrl: './city.component.html',
})
export class BasisRegionCityComponent extends TableBasis implements OnInit {
  url: string = '/city/list';
  /**
   * 是否显示模态框，默认为false
   */
  modalShow: boolean = false;
  /**
   * 验证表单
   */
  validateForm: FormGroup;
  /**
   * 当前编辑时ID
   */
  eidtId: number = null;
  /**
   * 省份
   */
  provinceValue: string | number;
  /**
   * 省份数据
   */
  provinceOptions: SFSchemaEnumType[];
  /**
 * 城市级别
 */
  levelOptions: SFSchemaEnumType[];

  @ViewChild('cityForm', { static: false }) cityForm: TemplateRef<any>;
  @ViewChild('cityFooter', { static: false }) cityFooter: TemplateRef<any>;

  searchSchema: SFSchema = {
    properties: {
      no: {
        type: 'string',
        title: '编号',
        ui: {
          placeholder: '请输入编号',
        },
      },
      name: {
        type: 'string',
        title: '名称',
        ui: {
          placeholder: '请输入名称',
        }
      },
      province_id: {
        type: 'string',
        title: '省份',
        ui: {
          placeholder: '请选择省份',
          widget: 'select',
          allowClear: true,
          asyncData: () => of(this.cacheService.getNone('province')),
        }
      },
      level: {
        type: 'string',
        title: '城市级别',
        ui: {
          placeholder: '请选择城市级别',
          widget: 'select',
          allowClear: true,
          asyncData: () => of(this.cacheService.getNone('ddl')[
            'CITY_LEVEL'
          ]),
        }
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id' },
    { title: '编码', index: 'no' },
    { title: '名称', index: 'name' },
    { title: '城市级别', index: 'level_text' },
    { title: '所属省份', index: 'province_name' },
    {
      title: '操作',
      acl: {
        ability: ['city.edit']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          type: 'none',
          click: (reload) => {
            this.validateForm.get('province_id').setValue(reload.province_id);
            this.validateForm.get('no').setValue(reload.no);
            this.validateForm.get('name').setValue(reload.name);
            this.validateForm.get('level').setValue(reload.level);
            this.provinceOptions = this.cacheService.getNone('province');
            this.levelOptions = this.cacheService.getNone('ddl')[
              'CITY_LEVEL'
            ];
            this._modalService.create({
              nzTitle: '编辑市区',
              nzContent: this.cityForm,
              nzFooter: this.cityFooter,
            });
            this.eidtId = reload.id;
          }
        },
      ]
    }
  ];

  constructor(
    private _region: RegionService,
    private injector: Injector,
    private _modalService: NzModalService,
    private fb: FormBuilder) {
    super(injector);
  }

  ngOnInit(): void {
    this.validateForm = this.fb.group({
      no: [null, [Validators.required, Validators.minLength(1), Validators.maxLength(20)]],
      name: [null, [Validators.required, Validators.minLength(1), Validators.maxLength(20)]],
      province_id: [null, [Validators.required]],
      level: [null, [Validators.required]],
    });
  }

  /**
   * 新增省份时回调
   */
  add(): void {
    this.eidtId = null;
    this.provinceOptions = this.cacheService.getNone('province');
    this._modalService.create({
      nzTitle: '新增市区',
      nzContent: this.cityForm,
      nzFooter: this.cityFooter,
    });
  }

  /**
   * 删除多少
   * @param {string} ids 以逗号分割
   */
  remove(): void {
    const ids: number[] = this.selectedRows.map(item => item.id);
    this._region.batchRemoveCity(ids).subscribe((res) => {
      this.reload();
    });
  }

  /**
   * 新增/编辑表单
   */
  submitForm(): void {
    if (this.eidtId == null) {
      this._region.addCity(this.validateForm.value).subscribe((res) => {
        if (res.code === 0) {
          this._modalService.closeAll();
          this.validateForm.reset();
          this.reload();
        }
      });
    } else {
      this._region.editCity(this.eidtId, this.validateForm.value).subscribe((res) => {
        if (res.code === 0) {
          this._modalService.closeAll();
          this.validateForm.reset();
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
}
