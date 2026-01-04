import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SFSchemaEnumType } from '@delon/form';
import { IndustryTransform } from '../../../../interface/from.interface';
import { BaseForm } from '../../../base-form';
import { IndustryService } from '../../../../service/industry.service';
import { MainDataService } from '../../../../service/main-data.service';

@Component({
  selector: 'app-industry-terminal-edit',
  templateUrl: './edit.component.html',
  styleUrls: [],
})
export class IndustryTerminalEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  validateForm: FormGroup;

  /** 省市区县 */
  district: SFSchemaEnumType[] = this.cacheService.getNone('district');
  /** 一级分类 */
  bigType: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL_BIG_TYPE'];
  /** 二级分类 */
  types: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['INDUSTRY.TYPE'];
  /** 终端性质 */
  property: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL.PROPERTY'];
  /** 三级分类 */
  catetroy: SFSchemaEnumType[] = this.cacheService.getNone('ddl')['TERMINAL.CATEGORY'];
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
    private _industryService: IndustryService,
    private _mainDataService: MainDataService,
    private _injector: Injector,
    private fb: FormBuilder,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      industry_id: [null, Validators.required], // 主数据ID
      name: [null, Validators.required], // 终端名称
      region: [null, Validators.required], // 省市区县
      big_type: [null, Validators.required], // 一级分类
      type_id: [null, Validators.required], // 二级分类
      property_id: [null, Validators.required], // 终端性质
      cate_id: [null, Validators.required], // 三级分类
      level_id: [null, Validators.required], // 终端等级
      grade_id: [null], // 人社等次
      address: [null, Validators.required], // 终端地址
      is_benchmark: [1, Validators.required], // 是否标杆

      doctor_number: [null], // 医生人数
      clinic_number: [null], // 日门诊量
      bed_number: [null], // 床位数
      specific_clinics: [null], // 特色专科

      area: [null], // 门店面积
      avg_customer_number: [null], // 月均客户数
      sale_volume: [null], // 月均销售额
      desc: [null], // 特点描述

      liaison: [null, Validators.required], // 主要联系人
      tel: [null], // 联系电话
      licence_no: [{ value: null, disabled: true }], // 营业执照号码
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
    if (this.record.id > 0) {
      this._industryService.view(this.record.id).subscribe((res) => {
        if (res.code === 0) {
          this.i = res.data;
          const data = res.data;
          this.city_id = data.city_id
          let region = [data.province_id, data.city_id, data.district_id];
          this.cascaderChange(region)
          this.validateForm.patchValue({
            industry_id: data.industry_id,
            name: data.name,
            region: [data.province_id, data.city_id, data.district_id],
            big_type: data.type_id,
            type_id: data.type_id,
            property_id: data.property_id,
            cate_id: data.category_id,
            address: data.address,
            level_id: data.level_id,

            doctor_number: data.doctor_number,
            clinic_number: data.clinic_number,
            bed_number: data.bed_number,
            specific_clinics: data.specific_clinics,

            area: data.area,
            avg_customer_number: data.avg_customer_number,
            sale_volume: data.sale_volume,
            desc: data.desc,

            liaison: data.liaison,
            tel: data.tel,
            licence_no: data.licence_no,
            licence_expire_date: data.licence_expire_date,

          });
        }
      });
    }
  }

  /**
   * 提交表单
   * @param {IndustryTransform} value
   */
  submitForm(value: IndustryTransform) {
    value.province_id = value['region'][0];
    value.city_id = value['region'][1];
    value.district_id = value['region'][2];
    delete value['region'];
    if (this.record.id > 0) {
      this._industryService.transform(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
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
          this.getTerminalGrade()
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
