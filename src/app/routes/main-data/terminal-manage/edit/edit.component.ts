import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SFSchemaEnumType } from '@delon/form';
import { TerminalManageForm } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { MainDataService } from '../../../../service/main-data.service';
import store from 'store';
@Component({
  selector: 'app-terminal-manage-edit',
  templateUrl: './edit.component.html',
  styles: [`
    .terminal-title-tabs { width: 100% }
    .modal-header { padding-bottom: 0; }
  `],
})
export class MainDataTerminalManageEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  validateForm: FormGroup;
  // 当前标签KEY
  active: number = 0;
  tabs: any[] = [
    { title: '医院及医疗机构', key: 0, disabled: false },
    { title: '药店', key: 1, disabled: false },
    { title: '诊所', key: 2, disabled: false },
  ];

  /** 省市区县 */
  district: any = this.cacheService.getNone('district');
  /** 一级分类 */
  bigType: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL_BIG_TYPE'];
  /** 二级分类 */
  types: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['INDUSTRY.TYPE'];

  /** 终端性质 */
  property: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL.PROPERTY'];
  /** 三级分类 */
  catetroy: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL.CATEGORY'];
  /** 三级分类 */
  catetroyPharmacy: SFSchemaEnumType[] = this.filterCatetroyPharmacy(2);
  /** 终端等级 */
  level: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL.LEVEL'];
  /** 人社等次 */
  gradeType: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL.GRADE'];
  /** 排名 */
  rankData: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL_RANK_TYPE'];
  /** 门店家数 */
  storesNumData: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL_STORES_NUM_TYPE'];
  /** 年销售额 */
  annualTurnoverData: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL_ANNUAL_TURNOVER_TYPE'];
  /** 城市级别 */
  cityLevelData: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['CITY_LEVEL'];
  /** 辖区人口数 */
  populationData: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL_POPULATION_TYPE'];
  /** 终端分级 */
  gradeData: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL_GRADE_TYPE'];

  //城市id
  city_id: any = null
  constructor(
    private modal: NzModalRef,
    private _mainDataService: MainDataService,
    private _injector: Injector,
    private fb: FormBuilder,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      name: [null, Validators.required], // 终端名称
      region: [null, Validators.required], // 省市区县
      big_type: [null, Validators.required], // 一级分类
      type_id: [null, Validators.required], // 二级分类
      property_id: [null, Validators.required], // 终端性质
      category_id: [null, Validators.required], // 三级分类
      level_id: [null, Validators.required], // 终端等级
      grade_id: [null], // 人社等次
      address: [null, Validators.required], // 终端地址
      is_benchmark: [1, Validators.required], // 是否标杆

      doctor_number: [null], // 医生数
      clinic_number: [null], // 日门诊量
      bed_number: [null], // 床位数
      specific_clinics: [null], // 特色专科

      area: [null], // 店面面积
      avg_customer_number: [null], // 月均客户数
      sale_volume: [null], // 月均销售额
      desc: [null], // 特点描述

      liaison: [null, Validators.required], // 主要联系人
      tel: [null], // 联系电话
      licence_no: [null, Validators.required], // 营业执照号码
      licence_expire_date: [null], // 执照到期时间

      rank: [null], // 排名
      stores_num: [null], // 门店家数
      annual_turnover: [null], // 年销售额
      city_level: [null], // 城市级别
      population: [null], // 辖区人口数
      grade: [null], // 终端分级

    });
  }

  ngOnInit(): void {
    const currentRole = store.get('currentRole');
    if (currentRole.id == 2) {
      this.tabs[0].disabled = true
      this.tabs[1].disabled = true
      this.active = 2
    }
    if (this.record.id > 0) {
      this._mainDataService.terminalManageview(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          const data = res.data;
          this.city_id = data.city_id
          if (data.type == 1) {
            this.active = 0;
            // this.tabs = this.tabs.filter(v => v.key == 0);
          } else if (data.type == 2) {
            this.active = 1;
            // this.tabs = this.tabs.filter(v => v.key == 1);
          } else {
            this.active = 2;
          }
          if (currentRole.id == 2) {
            this.tabs.forEach(ele => {
              if (ele.key != data.type - 1) {
                ele.disabled = true
              }
            });
          }
          // this.types = this.filterTypes(data.type);
          this.validateForm.patchValue({
            name: data.name, // 终端名称
            region: [data.province_id || null, data.city_id || null, data.district_id || null], // 省市区县
            big_type: data.big_type, // 一级分类
            type_id: data.type_id, // 二级分类
            property_id: data.property_id, // 终端性质
            category_id: data.category_id, // 三级分类
            level_id: data.level_id, // 终端等级
            grade_id: data.grade_id, // 人社等次
            address: data.address, // 终端地址
            is_benchmark: data.is_benchmark, // 是否标杆

            doctor_number: data.doctor_number, // 医生数
            clinic_number: data.clinic_number, // 日门诊量
            bed_number: data.bed_number, // 床位数
            specific_clinics: data.specific_clinics, // 特色专科

            area: data.area, // 店面面积
            avg_customer_number: data.avg_customer_number, // 月均客户数
            sale_volume: data.sale_volume, // 月均销售额
            desc: data.desc, // 特点描述
            tel: data.tel, // 电话
            licence_expire_date: data.licence_expire_date, // 执照到期时间
            rank: data.rank, // 排名
            stores_num: data.stores_num, // 门店家数
            annual_turnover: data.annual_turnover, // 年销售额
            city_level: data.city_level, // 城市级别
            population: data.population, // 辖区人口数
            grade: data.grade, // 终端分级
          });
          if (data.type == 3) {
            this.validateForm.patchValue({
              liaison: data.liaison ? data.liaison : '1', // 主要联系人
              licence_no: data.licence_no ? data.licence_no : '1', // 营业执照号码
            });
          } else {
            this.validateForm.patchValue({
              liaison: data.liaison, // 主要联系人
              licence_no: data.licence_no, // 营业执照号码
            });
          }
        }
      });
    } else {
      if (this.active == 2) {
        this.validateForm.patchValue({
          big_type: 3,//一级分类
          type_id: 4,//二级分类
          category_id: 4030, // 三级分类
          property_id: 3, // 终端性质
          level_id: 1, // 终端等级
          is_benchmark: 0, // 是否标杆
          liaison: 1,
          licence_no: 1
        });
      }
    }
  }

  /**
   * 筛选三级分类型
   * @param {number} value 类型值
   */
  filterCatetroyPharmacy(value): any[] {
    return this.cacheService.getNone('ddl')['TERMINAL.CATEGORY'].filter(v => v.extra_value == value);
  }

  /** Tab 面板变更回调 */
  tabsSelectChange(index: number): void {
    let num = index
    if (num == 1) {
      this.validateForm.patchValue({
        big_type: 2,//一级分类
        type_id: 3,//二级分类
        category_id: null, // 三级分类 【三级分类】可选择“连锁门店”、“单体药店”、“商超”
        is_benchmark: 1, // 是否标杆
        property_id: null, // 终端性质
        level_id: null, // 终端等级
      });
    } else if (num == 2) {
      this.validateForm.patchValue({
        big_type: 3,//一级分类
        type_id: 4,//二级分类
        category_id: 4030, // 三级分类
        property_id: 3, // 终端性质
        level_id: 1, // 终端等级
        is_benchmark: 0, // 是否标杆
        liaison: 1,
        licence_no: 1
      });
    } else {
      this.validateForm.patchValue({
        big_type: null,//一级分类
        type_id: null,//二级分类
        category_id: null, // 三级分类
        property_id: null, // 终端性质
        level_id: null, // 终端等级
        is_benchmark: 1, // 是否标杆
      });
    }

  }

  /**
   * 提交表单
   * @param {TerminalManageForm} value
   */
  submitForm(value: TerminalManageForm) {
    value.province_id = value['region'][0];
    value.city_id = value['region'][1];
    value.district_id = value['region'][2];
    value.licence_expire_date = value.licence_expire_date ? this.formatDate(value.licence_expire_date, 'YYYY-MM-DD') : null;
    delete value['region'];
    if (this.active == 2) {
      if (this.record.id > 0) {
        this._mainDataService.terminalEditClinic(this.record.id, value).subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
      } else {
        this._mainDataService.terminalAddClinic(value).subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
      }
    } else {
      if (this.record.id > 0) {
        this._mainDataService.terminalManageEdit(this.record.id, value).subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
      } else {
        this._mainDataService.terminalManageAdd(value).subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
        });
      }
    }
  }
  /**
   * 城市级联值发生改变时回调
   */
  cascaderChange(arr): void {
    this.city_id = arr ? arr[1] : null
    if (arr.length > 0) {
      this._mainDataService.getCityLevel(arr[1]).subscribe(res => {
        if (res.code === 0) {
          this.validateForm.patchValue({
            city_level: res.data.level > 0 ? res.data.level : null,
          })
        }
      });
    }

  }
  //获取终端分级
  getTerminalGrade() {
    let item = this.validateForm.value
    let params = {
      type_id: item.type_id,
      city_id: this.city_id,
      level_id: item.level_id,
      rank: item.rank,
      stores_num: item.stores_num,
      annual_turnover: item.annual_turnover,
      population: item.population,
    }
    if (item.type_id == 2) {
      if (this.city_id && item.level_id && item.city_level) {
        this._mainDataService.getTerminalGrade(params).subscribe(res => {
          if (res.code === 0) {
            this.validateForm.patchValue({
              grade: res.data > 0 ? res.data : null,
            })
          } else {
            this.validateForm.patchValue({
              grade: null,
            })
          }
        });
      }
    } else if (item.type_id == 6) {
      if (this.city_id && item.level_id && item.rank) {
        this._mainDataService.getTerminalGrade(params).subscribe(res => {
          if (res.code === 0) {
            this.validateForm.patchValue({
              grade: res.data > 0 ? res.data : null,
            })
          } else {
            this.validateForm.patchValue({
              grade: null,
            })
          }
        });
      }
    } else if (item.type_id == 4) {
      if (this.city_id && item.level_id && item.population) {
        this._mainDataService.getTerminalGrade(params).subscribe(res => {
          if (res.code === 0) {
            this.validateForm.patchValue({
              grade: res.data > 0 ? res.data : null,
            })
          } else {
            this.validateForm.patchValue({
              grade: null,
            })
          }
        });
      }
    } else {
      this.validateForm.patchValue({
        grade: null,
      })
    }


  }
  close(e) {
    e.preventDefault();
    this.modal.destroy();
  }

}
