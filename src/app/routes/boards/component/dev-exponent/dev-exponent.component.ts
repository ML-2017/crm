import { Component, Input, OnInit } from '@angular/core';
import { CacheService } from '@delon/cache';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from 'app/service/boards.service';
import { TerminalStatForm } from '../../boards.interface';
import { DataSendService } from 'app/service/data-send.service';


@Component({
  selector: 'mai-dev-exponent',
  templateUrl: './dev-exponent.component.html',
  styleUrls: ['./dev-exponent.component.less'],
})
export class DevExponentComponent implements OnInit {
  @Input() data = [];
  /**医疗机构数据*/
  medicalData: any = {
    three: {},
    two: {},
    one: {},
    other: {}
  };
  clinicData: any = {}
  synthesisData: any = {
    basic: {},
    terminal: {},
    other: {}
  }
  time_type: number | string = '1';
  /** 加载*/
  isLoading: boolean = false;

  constructor(
    private _boardsService: BoardsService,
    private _cacheService: CacheService,
    private _dataSendService: DataSendService,
  ) { }

  ngOnInit() {

  }

  /**
   * @description: 获取不同区域下终端统计数据
   */
  getCardList({ area_code, time_type }) {
    this.getMedical(area_code, time_type)
    this.getClinic(area_code, time_type)
    this.getSynthesis(area_code, time_type)
  }
  //医疗区域
  getMedical(area_code, time_type) {
    let params = {
      area_code: area_code,
      time_type: time_type,
      level_type: 1
    }
    this._boardsService.getStatisticsByTerminalLevel(params).subscribe(res => {
      let data: any = res.data
      this.medicalData.three = data.three
      this.medicalData.two = data.two
      this.medicalData.one = data.one
      this.medicalData.other = data.other
    });
  }
  //诊所
  getClinic(area_code, time_type) {
    let params = {
      area_code: area_code,
      time_type: time_type,
      level_type: 3,
      category_ids: '4030,4040'
    }
    this._boardsService.getStatisticsByTerminalLevel(params).subscribe(res => {
      let data: any = res.data[4]
      this.clinicData = data
    });
  }
  //基层4+终端3+其它8
  getSynthesis(area_code, time_type) {
    let params = {
      area_code: area_code,
      time_type: time_type,
      level_type: 2,
    }
    this._boardsService.getStatisticsByTerminalLevel(params).subscribe(res => {
      let data: any = res.data
      this.synthesisData.basic = data[4]
      this.synthesisData.terminal = data[3]
      this.synthesisData.other = data[8]
    });
  }
}
