import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { format } from 'date-fns';
import { BaseForm } from '../../../base-form';
import { AchieReleaseForm, AgreementDtlForm } from '../../../../interface/from.interface';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AchieService } from 'app/service/achie.service';

@Component({
  selector: 'app-achie-edit-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.less'],
})

export class AchieEditEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 表单 */
  validateForm: FormGroup;

  constructor(
    private _fb: FormBuilder,
    private _injector: Injector,
    private modal: NzModalRef,
    private _achieService: AchieService,
  ) {
    super(_injector);
    this.validateForm = this._fb.group({
      year: [String(new Date().getFullYear()), Validators.required],
      dept_id: [null],
      sys_company_id: [null],
      //任务-金额
      type1: this._fb.group({
        month_1: [null],
        month_2: [null],
        month_3: [null],
        month_4: [null],
        month_5: [null],
        month_6: [null],
        month_7: [null],
        month_8: [null],
        month_9: [null],
        month_10: [null],
        month_11: [null],
        month_12: [null],
      }),
      //任务-分数
      type2: this._fb.group({
        month_1: [null],
        month_2: [null],
        month_3: [null],
        month_4: [null],
        month_5: [null],
        month_6: [null],
        month_7: [null],
        month_8: [null],
        month_9: [null],
        month_10: [null],
        month_11: [null],
        month_12: [null],
      }),
      //基数-金额
      type3: this._fb.group({
        month_1: [null],
        month_2: [null],
        month_3: [null],
        month_4: [null],
        month_5: [null],
        month_6: [null],
        month_7: [null],
        month_8: [null],
        month_9: [null],
        month_10: [null],
        month_11: [null],
        month_12: [null],
      }),
      //基数-分数
      type4: this._fb.group({
        month_1: [null],
        month_2: [null],
        month_3: [null],
        month_4: [null],
        month_5: [null],
        month_6: [null],
        month_7: [null],
        month_8: [null],
        month_9: [null],
        month_10: [null],
        month_11: [null],
        month_12: [null],
      })
    });
  }

  ngOnInit(): void {
    // 判断为编辑 则格式化 反查数据
    if (Array.isArray(this.i) && this.i.length) {
      const value = {
        year: this.i[0].year,
        dept_id: this.i[0].dept_id,
        sys_company_id: this.i[0].sys_company_id,
      };
      this.i.forEach(item => {
        if (item.type == 1) value['type1'] = Object.assign({}, item);
        if (item.type == 2) value['type2'] = Object.assign({}, item);
        if (item.type == 3) value['type3'] = Object.assign({}, item);
        if (item.type == 4) value['type4'] = Object.assign({}, item);
      })
      this.validateForm.patchValue(value);
    } else {
      this.validateForm.patchValue(this.record);
    }
  }

  sumbit(value: any) {
    value.year = value.year ? format(value.year, 'YYYY') : null;
    const { year, dept_id, sys_company_id, type1, type2, type3, type4 } = value;
    const _value = [];
    //金额 
    _value.push({ year, dept_id, sys_company_id, ...type1, type: 1 })
    //分数
    _value.push({ year, dept_id, sys_company_id, ...type2, type: 2 })
    //金额 
    _value.push({ year, dept_id, sys_company_id, ...type3, type: 3 })
    //分数
    _value.push({ year, dept_id, sys_company_id, ...type4, type: 4 })
    this._achieService.release(_value).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  /**
   * 重置表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.validateForm.reset();
  }

  close() {
    this.modal.destroy();
  }
}