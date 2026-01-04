import { Component, OnInit, ViewChild } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFComponent } from '@delon/form';
import { GoodsService } from '../../../../service/goods.service';
import { OrganizationService } from '../../../../service/organization.service';
import { filterAttr } from '../../../../utils/utils';
import { GoodsDeptForm } from '../../../../interface/from.interface';

@Component({
  selector: 'app-basis-goods-dept-edit',
  templateUrl: './edit.component.html',
})
export class BasisDeptGoodsEditComponent implements OnInit {
  record: any = {};
  i: any;
  @ViewChild('sf', { static: false }) sf: SFComponent;
  schema: SFSchema = {
    properties: {
      display_name: { type: 'string', title: '名称', },
      dept_ids: { type: 'string', title: '部门名称', },
    },
    required: ['dept_ids'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $dept_ids: {
      widget: 'tree-select',
      placeholder: '请选择部门',
      multiple: true,
      defaultExpandAll: true,
      checkable: true,
      allowClear: true,
      dropdownStyle: { height: '50vh', 'overflow-y': 'auto' },
    },
    $display_name: {
      placeholder: '请填写部门信息名称',
    },
  };

  constructor(
    private modal: NzModalRef,
    private _goodsService: GoodsService,
    private _organizationService: OrganizationService,
  ) { }

  ngOnInit(): void {
    this._organizationService.getTreeOptions().subscribe(res => {
      this.schema.properties.dept_ids.enum = res;
      if (this.record.id > 0) {
        this._goodsService.viewDept(this.record.id).subscribe((res) => {
          res.data.dept_ids = res.data.depts.map(m => m.id)
          res.data.display_name = res.data.name
          this.i = res.data;
        });
      } else {
        this.sf.refreshSchema();
      }
    });
  }

  /**
   * 提交
   * @param {GoodsDeptForm} value
   */
  save(value: GoodsDeptForm) {
    if (this.record.id > 0) {
      this._goodsService.editDept(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._goodsService.addDept(value).subscribe(res => {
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
