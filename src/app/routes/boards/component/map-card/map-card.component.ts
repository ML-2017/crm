import { Component, Input, OnInit } from '@angular/core';
import { CacheService } from '@delon/cache';
import { _HttpClient } from '@delon/theme';
import { BoardsService } from 'app/service/boards.service';
import { TerminalStatForm } from '../../boards.interface';

interface CardData {
  /** 标题 */
  title: string;
  /** 左边百分比 */
  percent: string;
  /** 市场总量 */
  marketTotal: string | number;
  /** 已开发 */
  developedNum: string | number;
  /** 根据层级显示颜色 */
  level?: number;
  /** 已开发总量 */
  terminal: number;
  /** 占比 */
  rate: number;
  /** 市场总量 */
  market: string | number;
}

@Component({
  selector: 'mai-map-card',
  templateUrl: './map-card.component.html',
  styleUrls: ['./map-card.component.less'],
})
export class MapCardComponent implements OnInit {
  @Input() data =[];
  /** 数据*/
  cardData: CardData[];

  /** 加载*/
  isLoading: boolean = false;

  constructor(
    private _boardsService: BoardsService,
    private _cacheService: CacheService
  ) { }

  ngOnInit() { }

  /**
   * @description: 获取不同区域下终端统计数据
   */
  getCardList({ area_code, mapData }) {
    this.cardData = [];

    //终端类型字典
    const terminalCategoryDict: any[] = this._cacheService.getNone(
      'terminal_category',
    );
    const categorys: any[] = terminalCategoryDict.filter(item => {
      return (
        item.label.indexOf('诊所') > -1 || item.label.indexOf('村卫生室') > -1
      );
    });
    const category_ids = categorys.map(item => item.value).join(',');

    //行政区划代码
    const form1 = {
      area_code,
      ...mapData,
    };
    const form2 = {
      area_code,
      type_ids: 4,
      ...mapData,
      category_ids,
    };

    this.isLoading = true;

    //获取数据 根据先后排列
    this.getTerminalStatistic(form1).then((data) => {
      this.setCardData(data);
      return this.getTerminalStatistic(form2);
    }).then((data) => {
      this.setCardData(data, '诊所/村卫生室');
    }).finally(() => {
      this.isLoading = false;
    })
  }

  /**
   * @description: 保存CardData
   * @param {object} data 终端数据
   */
  setCardData(data: any, obsTitle?: string) {
    //终端类型字典
    const terminalTypeDict = this._cacheService.getNone('terminal_type');

    if (data && Object.keys(data).length) {
      const _cardData = Object.keys(data).map(key => {
        const title: string = obsTitle
          ? obsTitle
          : this.getDictValue(key, terminalTypeDict);
        const rate = data[key]['rate'];
        // 百分比取整
        data[key]['rate'] = Math.floor(rate) + '%';
        let level = 1;
        if (rate < 60) {
          level = 3;
        } else if (rate < 80) {
          level = 2;
        } else {
          level = 1;
        }
        return {
          title,
          type: key,
          level: level,
          ...data[key],
        };
      });

      this.cardData = this.cardData.concat(_cardData);
    }
  }

  /**
   * @description: 获取字典值
   * @param {String} key key
   * @param {String} dictList 字典列表
   */
  getDictValue(key: any, dictList: any) {
    if (!dictList || dictList == null) return '';
    for (let i = 0; i < dictList.length; i++) {
      const element = dictList[i];
      if (element.value == key) return element.label;
    }
    return '';
  }

  /**
   * @description: 获取地图区域的终端数
   */
  getTerminalStatistic(params: TerminalStatForm) {
    return new Promise(resolve => {
      this._boardsService.terminalStatistics(params).subscribe(res => {
        if (res.code === 0) {
          resolve(res.data || {});
        }
      });
    });
  }
}
