import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { RegionService } from '../../../../service/region.service';
import { TableBasis } from '../../../table-basis';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-basis-region-province',
  templateUrl: './province.component.html',
})
export class BasisRegionProvinceComponent extends TableBasis implements OnInit {
  url: string = '/province/list';
  /**
   * 是否显示模态框，默认为false
   */
  modalShow: boolean = false;
  /**
   * 验证表单
   */
  validateForm: FormGroup;
  /**
   * 当前为什么操作，添加: add 编辑: edit
   */
  operate: string = 'add';
  /**
   * 当前编辑时ID
   */
  eidtId: number;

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
          placeholder: '请输入名称',
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id' },
    { title: '编码', index: 'no' },
    { title: '名称', index: 'name' },
    {
      title: '操作',
      acl: {
        ability: ['	province.edit']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          type: 'none',
          click: (reload) => {
            this.validateForm.get('no').setValue(reload.no);
            this.validateForm.get('name').setValue(reload.name);
            this.openModal();
            this.operate = 'edit';
            this.eidtId = reload.id;
          }
        },
      ]
    }
  ];

  constructor(
    private _region: RegionService,
    private _injector: Injector,
    private fb: FormBuilder) {
    super(_injector);
  }

  ngOnInit(): void {
    this.validateForm = this.fb.group({
      no: [ null, [ Validators.required, Validators.minLength(1), Validators.maxLength(20) ] ],
      name: [ null, [ Validators.required, Validators.minLength(1), Validators.maxLength(20) ] ],
    });
  }

  /**
   * 显示模态框
   */
  openModal(): void {
    this.modalShow = true;
  }

  /**
   * 关闭模态框
   */
  colseModal(): void {
    this.modalShow = false;
    this.validateForm.get('no').setValue('');
    this.validateForm.get('name').setValue('');
  }

  /**
   * 新增省份时回调
   */
  add(): void {
    this.operate = 'add';
    this.openModal();
  }

  /**
   * 删除多少
   */
  remove(): void {
    const ids: number[] = this.selectedRows.map(item => item.id);
    this._region.batchRemoveProvince(ids).subscribe((res) => {
      this.reload();
    });
  }

  /**
   * 关闭模态框
   */
  handleCancel(): void {
    this.colseModal();
  }

  /**
   * 新增/编辑表单
   */
  submitForm(): void {
    if (this.operate === 'add') {
      this._region.addProvince(this.validateForm.value).subscribe((res) => {
        this.handleCancel();
        this.reload();
      });
    } else if (this.operate === 'edit') {
      this._region.editProvince(this.eidtId, this.validateForm.value).subscribe((res) => {
        this.handleCancel();
        this.reload();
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
