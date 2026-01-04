import { Component, OnInit, Injector } from '@angular/core';
import { SFSchema, SFSchemaEnum, SFSchemaEnumType } from '@delon/form';
import { NzModalRef, NzTreeNodeOptions } from 'ng-zorro-antd';
import { AchieService } from '../../../../service/achie.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { BaseForm } from '../../../base-form';
import { NzMessageService } from 'ng-zorro-antd';
import { ModalHelper } from '@delon/theme';
import { userConfig } from '../../../../selects/index.select';
import { year } from '../../../../utils/utils-function';

@Component({
  selector: 'app-achie-meeting-edit',
  templateUrl: './edit.component.html',
  styles: [`
    ::ng-deep .evection-form .ant-form-extra {
      color: red;
    }
  `],
})
export class AchieMeetingEditComponent extends BaseForm
  implements OnInit {
  /** 模态框 */
  modalHelper: ModalHelper;
  record: any = {};
  type: string
  validateForm: FormGroup;
  i: any;
  userConfig: selectModal = userConfig({
    params: {},
  });
  /** 年份列表 */
  yearOptions: SFSchemaEnum[] = year(0).map(m => ({ label: `${m}年`, value: m })).reverse();
  /** 责任人*/
  userData: any;
  /** 分线 */
  branchingTypes: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'BRANCHING'
  ];
  /** 会议大类 */
  categoryTypes: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'CONFERENCES_CATEGORY'
  ];
  /** 类别 */
  typesList: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'CONFERENCES_TYPE'
  ];
  /** 会议类型 */
  meetingTypes: SFSchemaEnumType[] = []
  /** 会议类型 */
  meetingTypes1: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'COMMERCE_TYPE'
  ]
  /** 会议类型 */
  meetingTypes2: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'DEPARTMENT_TYPE'
  ];
  searchSchema: SFSchema = {
    properties: {},
  };

  constructor(
    private modal: NzModalRef,
    private _achieService: AchieService,
    private fb: FormBuilder,
    private _injector: Injector,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      year: [new Date().getFullYear(), [Validators.required]],  // 所属年份
      user_id: [null, [Validators.required]],
      branching_id: [{ value: null, disabled: true }],
      province: [{ value: null, disabled: true }],
      area: [{ value: null, disabled: true }],
      category_id: [null, [Validators.required]],
      type: [null, [Validators.required]],
      subclass_id: [null, [Validators.required]],
      month_1: [null, [Validators.required]],
      month_2: [null, [Validators.required]],
      month_3: [null, [Validators.required]],
      month_4: [null, [Validators.required]],
      month_5: [null, [Validators.required]],
      month_6: [null, [Validators.required]],
      month_7: [null, [Validators.required]],
      month_8: [null, [Validators.required]],
      month_9: [null, [Validators.required]],
      month_10: [null, [Validators.required]],
      month_11: [null, [Validators.required]],
      month_12: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._achieService.conferencesTargetView(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          this.userData = res.data.user
          if (res.data.category_id == 1) {
            this.meetingTypes = this.meetingTypes1
            this.validateForm.get('type').setValidators([Validators.required]);
          } else {
            this.meetingTypes = this.meetingTypes2
            this.validateForm.get('type').clearValidators();
          }
          this.validateForm.patchValue({
            year: res.data.year,
            user_id: res.data.user.id,
            // branching_id: res.data.xxx,
            // province: res.data.xxx,
            // area: res.data.xxx,
            category_id: res.data.category_id,
            type: res.data.type,
            subclass_id: res.data.subclass_id,
            month_1: res.data.month_1,
            month_2: res.data.month_2,
            month_3: res.data.month_3,
            month_4: res.data.month_4,
            month_5: res.data.month_5,
            month_6: res.data.month_6,
            month_7: res.data.month_7,
            month_8: res.data.month_8,
            month_9: res.data.month_9,
            month_10: res.data.month_10,
            month_11: res.data.month_11,
            month_12: res.data.month_12,
          });
        }
      });
    }
  }
  /** 会议大类选择项发生变化回调 */
  categoryChange(value: number): void {
    if (value == 1) {
      this.meetingTypes = this.meetingTypes1
      this.validateForm.get('type').setValidators([Validators.required]);
    } else {
      this.meetingTypes = this.meetingTypes2
      this.validateForm.get('type').clearValidators();
    }
    this.validateForm.patchValue({
      subclass_id: null
    });
  }
  /**
   * 提交表单
   * @param {any} value
   */
  submitForm(value: any): void {
    if (this.record.id > 0) {
      this._achieService.editConferencesTarget(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._achieService.addConferencesTarget(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }


  /**
   * 重置表单
   * @param {MouseEvent} e
   */
  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.validateForm.reset();
  }

  /**
   * 关闭模态框回调
   */
  close() {
    this.modal.destroy();
  }
}
