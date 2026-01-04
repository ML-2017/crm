import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { SaleagreementService } from '../../../../service/saleagreement.service';
import { FormGroup, FormBuilder, FormArray } from '@angular/forms';

@Component({
  selector: 'app-marketing-saleagreement-edit-hospital-quarter',
  templateUrl: './edit-hospital-quarter.component.html',
  styleUrls: ['../view.less'],
})
export class MarketingSaleagreementEditHospitalQuarterComponent extends BaseForm implements OnInit {
  id: number;

  /** 表单 */
  validateForm: FormGroup;

  LevelNumber: string[] = ['', '一', '二', '三', '四', '五']

  constructor(
    private _fb: FormBuilder,
    private _injector: Injector,
    private modal: NzModalRef,
    private _saleagreementService: SaleagreementService,
  ) {
    super(_injector);
    this.validateForm = this._fb.group({
      //医院推广销量
      agreement_h_season_tasks: this._fb.array([
        this._fb.group({
          hospital_level: [3],
          s1: [null],
          s2: [null],
          s3: [null],
          s4: [null],
        }),
        this._fb.group({
          hospital_level: [2],
          s1: [null],
          s2: [null],
          s3: [null],
          s4: [null],
        }),
        this._fb.group({
          hospital_level: [1],
          s1: [null],
          s2: [null],
          s3: [null],
          s4: [null],
        }),
      ]), //商业采购价
    });
  }

  get hSeasonArray(): FormArray {
    return this.validateForm.get('agreement_h_season_tasks') as FormArray;
  }

  ngOnInit(): void {
  }

  sumbit(value: any) {
    const { id } = this;
    this._saleagreementService.addHospitalSeason(id, value).subscribe(res => {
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
