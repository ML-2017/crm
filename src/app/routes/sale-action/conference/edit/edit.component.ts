import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SFSchemaEnumType } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { ConferenceService } from '../../../../service/conference.service';
import { cloneDeep } from 'lodash';
import { filterObjEmpty } from '../../../../utils/utils-function';
import { format } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd';
import {
  marketConfig,
  goodsListConfig,
  hospitalListConfig,
  hospitalDeptListConfig,
  provinceConfig,
  lecturerConfig,
  ufCustomerConfig,
  userConfig
} from '../../../../selects/index.select';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-basis-conference-edit',
  templateUrl: './edit.component.html',
})
export class BasisConferenceEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  loadingBtn = false;
  validateForm: FormGroup;
  isManager: any
  isRequired = true;
  userConfig: selectModal = userConfig({
    params: {},
  });
  /** 申请人*/
  userData: any;
  /** 授课人 */
  customer: any;
  /** 授课人选择 */
  marketConfig: selectModal = marketConfig({
    params: {},
    attr: 'customer',
  });

  lecturerConfig: selectModal = lecturerConfig({
    params: {},
  });
  ufCustomerConfig: selectModal = ufCustomerConfig({
    params: {},
  });
  /** 业务员*/
  operatorData: any;
  /** 区域负责人 */
  regional_leader: any;
  /** 办公室主任 */
  office_director: any;
  /** 分线 */
  branchingTypes: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'BRANCHING'
  ];
  /** 医院等级 */
  hospitalLevel: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'CONFERENCES.HOSPITAL_LEVEL'
  ];
  /** 会议大类 */
  meetingClasses: SFSchemaEnumType[] = [
    { label: '学术会议', value: 0 },
    { label: '推广会议', value: 1 },
  ];
  /** 是否领料 */
  pickingTypes: SFSchemaEnumType[] = [
    { label: '是', value: 1 },
    { label: '否', value: 0 },
  ];
  /** 会议类型 */
  meetingTypes: SFSchemaEnumType[] = []
  meetingTypes1: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['DEPARTMENT_TYPE'].filter(v => v.extra_value == 2);
  meetingTypes2: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['DEPARTMENT_TYPE'].filter(v => v.extra_value == 1);
  meetingTypes3: SFSchemaEnumType[] = this.cacheService.getNone('ddl')[
    'COMMERCE_TYPE'
  ];

  /** 终端医院 */
  terminal: any;
  /** 终端医院配置 */
  hospitalListConfig: selectModal = hospitalListConfig({ params: {} });
  /** 科室 */
  dept: any;
  /** 科室配置 */
  hospitalDeptListConfig: selectModal = hospitalDeptListConfig({ params: {} });
  /** 货品 */
  goods: any;
  /** 货品配置 */
  goodsListConfig: selectModal = goodsListConfig({});
  /** 省份 */
  provinceData: any;
  /** 省份配置 */
  provinceConfig: selectModal = provinceConfig({});
  constructor(
    private modal: NzModalRef,
    private _conferenceService: ConferenceService,
    private _injector: Injector,
    private fb: FormBuilder,
    private _message: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      name: [null, [Validators.required]], // 会议名称
      apply_date: [null, [Validators.required]], // 申请日期
      proposer: [null, [Validators.required]], // 申请人
      operator_id: [null],//业务员
      lecturer_id: [null, [Validators.required]], // 授课人
      department: [null, [Validators.required]], // 部门
      budget: [null, [Validators.required]], // 会议费用
      expert_fees: [null, [Validators.required]], // 专家费用
      is_picking: [null, [Validators.required]], // 是否需领料
      picking_memo: [null, [Validators.required]], // 领用原由
      branching: [null, [Validators.required]], // 分线
      type: [null, [Validators.required]], // 会议类型
      sonType: [null, [Validators.required]], // 会议类型
      province_id: [null, [Validators.required]], // 省份
      regional_leader_id: [null, [Validators.required]], // 区域负责人
      meeting_time: [null, [Validators.required]], // 会议时间
      meeting_address: [null, [Validators.required]], // 会议地点
      participants: [null, [Validators.required]], // 参会人数
      hospital_id: [null, [Validators.required]], // 医院id
      level_name: [null, [Validators.required]], // 医院等级
      hospital_depart_id: [null, [Validators.required]], // 科室id
      goods_id: [null, [Validators.required]], // 产品id
      goods_admission_time: [null, [Validators.required]], // 产品入院时间
      sales_volume: [null, [Validators.required]], // 现销量
      objectives: [null, [Validators.required]], // 会议目的
      office_director_id: [null, this.isManager ? [Validators.required] : ''], // 办事处主任
      participant_address: [null, [Validators.required]], // 参会单位
      teacher_name: [null, [Validators.required]], // 授课人
      conferences_material: [[]],//领料list
    });
  }

  ngOnInit(): void {
    let userInfo = JSON.parse(localStorage.getItem('user'));
    this.validateForm.patchValue({
      proposer: userInfo.id,
      department: userInfo.dept_name,
    });
    this.userData = {
      id: userInfo.id,
      name: userInfo.name
    };
    this._conferenceService.getIsManager().subscribe(res => {
      this.isManager = res.data
    });
    if (this.record.id > 0) {
      this._conferenceService.view(this.record.id).subscribe(res => {
        this.i = res.data;
        if (res.code === 0) {
          res.data.lecturer_id = res.data.lecturer ? res.data.lecturer.id : null;
          res.data.regional_leader_id = res.data.regional_leader ? res.data.regional_leader.id : null;
          res.data.office_director_id = res.data.office_director ? res.data.office_director.id : null;
          res.data.province_id = res.data.province ? res.data.province.id : null;
          res.data.goods_id = res.data.goods ? res.data.goods.id : null;
          res.data.hospital_id = res.data.hospital ? res.data.hospital.id : null;
          res.data.hospital_depart_id = res.data.hospital_depart ? res.data.hospital_depart.id : '';
          if (res.data.type == 0) {
            res.data.participant_address = 1;
            res.data.sonType = res.data.depart_meeting_type
            if (res.data.branching === 0 || res.data.branching === 2 || res.data.branching === 3 || res.data.branching === 5 || res.data.branching === 9) {
              this.meetingTypes = this.meetingTypes2
            } else {
              this.meetingTypes = this.meetingTypes1
            }
          } else {
            res.data.hospital_id = 1;
            res.data.level_name = 1;
            res.data.hospital_depart_id = 1;
            res.data.goods_admission_time = 1;
            res.data.teacher_name = 1
            res.data.sonType = res.data.commerce_meeting_type
            this.meetingTypes = this.meetingTypes3
          }
          this.provinceData = res.data.province;
          this.customer = res.data.lecturer;
          this.regional_leader = res.data.regional_leader;
          this.office_director = res.data.office_director;
          this.goods = res.data.goods;
          this.terminal = res.data.hospital;
          this.dept = res.data.hospital_depart;
          const data = cloneDeep(res.data);
          this.validateForm.patchValue(data)
          this.operatorData = res.data.operator
          this.sonTypeChange(res.data.sonType)
        }
      });
    }
  }
  /**
   * 医院选择回调
   * @param {any} items 当前选择的值
   */
  hospitalChange(items: any[]): void {
    this.hospitalDeptListConfig.params.hospital_id = items[0].id;
  }

  //申请人选择回调
  proposerChange(items: any[]) {
    if (items[0].dept_name) {
      this.validateForm.patchValue({
        department: items[0].dept_name,
      });
    }
  }
  //产品线选择回调
  changeBranching(value) {
    if (this.validateForm.value.type === 0) {
      if (value === 0 || value === 2 || value === 3 || value === 5 || value === 9) {
        this.meetingTypes = this.meetingTypes2
      } else {
        this.meetingTypes = this.meetingTypes1
      }
    } else if (this.validateForm.value.type === 1) {
      this.meetingTypes = this.meetingTypes3
    } else {
      this.meetingTypes = []
    }
    this.validateForm.patchValue({
      sonType: null,
    });
  }
  /**
   * 会议类型改变回调
   */
  typeChange(): void {
    if (this.validateForm.value.type == 0) {
      this.validateForm.patchValue({
        participant_address: 1, // 参会单位
        hospital_id: null, // 医院
        level_name: null, //
        teacher_name: null,
        hospital_depart_id: null, // 科室名称
        goods_admission_time: null, // 产品入院时间\
        sonType: null
      });
      if (this.validateForm.value.branching === 0 || this.validateForm.value.branching === 2 || this.validateForm.value.branching === 3 || this.validateForm.value.branching === 5 || this.validateForm.value.branching === 9) {
        this.meetingTypes = this.meetingTypes2
      } else {
        this.meetingTypes = this.meetingTypes1
      }
    } else {
      this.validateForm.patchValue({
        hospital_id: 1, // 医院
        level_name: 1, // 医院等级
        teacher_name: 1,
        hospital_depart_id: 1, // 科室名称
        goods_admission_time: 1, // 产品入院时间\
        participant_address: null, // 参会单位
        sales_volume: 1, // 提示物数量
        sonType: null
      });
      this.meetingTypes = this.meetingTypes3
    }
  }
  //会议类型回调
  sonTypeChange(value) {
    if (value && value === 1) {
      this.isRequired = true
      this.validateForm.get('province_id').setValidators([Validators.required]);
      this.validateForm.get('regional_leader_id').setValidators([Validators.required]);
      this.validateForm.get('teacher_name').setValidators([Validators.required]);
      this.validateForm.get('meeting_time').setValidators([Validators.required]);
      this.validateForm.get('meeting_address').setValidators([Validators.required]);
      this.validateForm.get('participants').setValidators([Validators.required]);
      this.validateForm.get('participant_address').setValidators([Validators.required]);
      this.validateForm.get('hospital_id').setValidators([Validators.required]);
      this.validateForm.get('level_name').setValidators([Validators.required]);
      this.validateForm.get('hospital_depart_id').setValidators([Validators.required]);
      this.validateForm.get('goods_id').setValidators([Validators.required]);
      this.validateForm.get('goods_admission_time').setValidators([Validators.required]);
      this.validateForm.get('sales_volume').setValidators([Validators.required]);
      this.validateForm.get('objectives').setValidators([Validators.required]);
    } else {
      this.isRequired = false
      this.validateForm.get('province_id').clearValidators();
      this.validateForm.get('regional_leader_id').clearValidators();
      this.validateForm.get('teacher_name').clearValidators();
      this.validateForm.get('meeting_time').clearValidators();
      this.validateForm.get('meeting_address').clearValidators();
      this.validateForm.get('participants').clearValidators();
      this.validateForm.get('participant_address').clearValidators();
      this.validateForm.get('hospital_id').clearValidators();
      this.validateForm.get('level_name').clearValidators();
      this.validateForm.get('hospital_depart_id').clearValidators();
      this.validateForm.get('goods_id').clearValidators();
      this.validateForm.get('goods_admission_time').clearValidators();
      this.validateForm.get('sales_volume').clearValidators();
      this.validateForm.get('objectives').clearValidators();
    }
    this.validateForm.get('province_id').updateValueAndValidity();
    this.validateForm.get('regional_leader_id').updateValueAndValidity();
    this.validateForm.get('teacher_name').updateValueAndValidity();
    this.validateForm.get('meeting_time').updateValueAndValidity();
    this.validateForm.get('meeting_address').updateValueAndValidity();
    this.validateForm.get('participants').updateValueAndValidity();
    this.validateForm.get('participant_address').updateValueAndValidity();
    this.validateForm.get('hospital_id').updateValueAndValidity();
    this.validateForm.get('level_name').updateValueAndValidity();
    this.validateForm.get('hospital_depart_id').updateValueAndValidity();
    this.validateForm.get('goods_id').updateValueAndValidity();
    this.validateForm.get('goods_admission_time').updateValueAndValidity();
    this.validateForm.get('sales_volume').updateValueAndValidity();
    this.validateForm.get('objectives').updateValueAndValidity();
  }

  //是否领料回调
  pickingChange(value): void {
    if (value === 1) {
      this.validateForm.get('picking_memo').setValidators([Validators.required]);
    } else {
      this.validateForm.get('picking_memo').clearValidators();
    }
    this.validateForm.get('picking_memo').updateValueAndValidity();
  }
  cancel(type): void {
    this.submitForm(this.validateForm.value, type);
    this.loadingBtn = true;
  }

  confirm(type): void {
    if (type == 'OA' && this.validateForm.value.is_picking == 1 && this.validateForm.value.conferences_material.length <= 0) {
      this._message.info('此会议需领料，请在会议详情添加领料详情！');
      return
    }
    this.submitForm(this.validateForm.value, type);
    this.loadingBtn = true;
  }
  /**
   * 提交表单
   */
  submitForm(value: any, type) {
    let formData = value;
    formData.meeting_time = formData.meeting_time ? format(formData.meeting_time, 'YYYY-MM-DD HH:mm:ss') : null
    formData.apply_date = format(formData.apply_date, 'YYYY-MM-DD')
    formData.goods_admission_time = formData.goods_admission_time ? format(formData.goods_admission_time, 'YYYY-MM-DD') : null
    if (formData.is_picking == 0) {
      formData.picking_memo = null
    }
    if (formData.type === 0) {
      formData.department_meeting = {
        hospital_id: formData.hospital_id,
        hospital_depart_id: formData.hospital_depart_id,
        goods_admission_time: formData.goods_admission_time,
        level_name: formData.level_name,
        teacher_name: formData.teacher_name,
        type: formData.sonType
      };
    } else {
      formData.commerce_meeting = {
        participant_address: formData.participant_address,
        type: formData.sonType
      };
    }
    if (this.record.id > 0) {
      if (type == 'draft') {
        formData.status = 0;
        this._conferenceService
          .editMeeting(this.record.id, formData)
          .subscribe(res => {
            if (res.code === 0) {
              this.modal.close(true);
            }
          });
      } else {
        formData.status = 1;
        this._conferenceService
          .editMeeting(this.record.id, formData)
          .subscribe(res => {
            if (res.code === 0) {
              this.modal.close(true);
            }
          });
      }
    } else {
      if (type == 'draft') {
        formData.status = 0;
        this._conferenceService
          .addMeeting(formData)
          .subscribe(res => {
            if (res.code === 0) {
              this.modal.close(true);
            }
          });
      } else {
        formData.status = 1;
        this._conferenceService
          .addMeeting(formData)
          .subscribe(res => {
            if (res.code === 0) {
              this.modal.close(true);
            }
          });
      }
    }
  }

  close(e) {
    e.preventDefault();
    this.modal.destroy();
  }
}
