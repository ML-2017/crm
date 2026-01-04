import { HttpClient } from '@angular/common/http';
import {
  Component,
  Input,
  Output,
  OnInit,
  AfterViewInit,
  OnDestroy,
  EventEmitter,
  ViewChild,
  ElementRef
} from '@angular/core';
import { ResponseListData } from 'app/interface/basis.interface';
import { AreaCodeAndTypeForm } from '../../boards.interface';
import { BoardsService } from 'app/service/boards.service';
import * as echarts from 'echarts';
import { Observable } from 'rxjs';
import { SPECIALPROVINCES } from './dev-exponent-chart.constant';
import { DataSendService } from 'app/service/data-send.service';

interface MapLevel {
  // 行政名称
  name: string;
  //行政编码
  code: string;
  //行政类型  country：国家级   province：省级   city：市级   area：区
  type: string;
}

interface HeadColumns {
  title: string;
  index: string;
}

@Component({
  selector: 'mai-dev-exponent-chart',
  templateUrl: './dev-exponent-chart.component.html',
  styleUrls: ['./dev-exponent-chart.component.less'],
})
export class DevExponentChartComponent
  implements OnInit, AfterViewInit, OnDestroy {
  /** 宽度 */
  @Input() width: string = '100%';
  /** 宽度 */
  @Input() height: string = '100%';
  /** 颜色数组 */
  @Input() colors: string[] = [];
  /** 数据请求地址 */
  @Input() params: AreaCodeAndTypeForm;

  /** 是否缩放 默认允许缩放 */
  @Input() isScale: boolean = true;

  /** 是否显示视觉映射 默认不显示 */
  @Input() showVisual: boolean = false;

  /**  当前地区的行政区划代码 */
  @Output() onChange = new EventEmitter<any>();

  areaCode: number | string = '';
  time_type: number | string = '1';

  /** echart构造器*/
  EC: any = echarts as any;

  /** mapChart*/
  mapChart: any = null;

  /**  当前地图层级*/
  mapLevelList: MapLevel[] = [
    {
      name: '全国',
      code: '',
      type: 'country',
    },
  ];
  /** 产品列表 */
  @ViewChild('list', { static: true }) list: ElementRef<any>;
  /** 定时器 */
  timer: any = null;
  /** 开发指数医疗机构数据 */
  exploitMedicalList: any[] = [
    { no: 1, title: '三级', num: 123, amount: 456, rate: 235, dev: '48%' },
    { no: 2, title: '二级', num: 786, amount: 7865, rate: 673, dev: '52%' },
    { no: 3, title: '一级', num: 8656, amount: 28, rate: 865, dev: '63%' },
    { no: 4, title: '其他', num: 283, amount: 3726, rate: 875, dev: '59%' },
  ];
  /** 开发指数otc机构数据 */
  exploitOTCList: any[] = [
    { no: 1, title: '零售终端', num: 423, amount: 423, rate: 876, dev: '25%' },
    { no: 2, title: '基层医疗', num: 865, amount: 568, rate: 523, dev: '92%' },
    { no: 3, title: '诊所', num: 875, amount: 535, rate: 568, dev: '55%' },
    { no: 4, title: '其他', num: 268, amount: 248, rate: 969, dev: '68%' },
  ];
  /** 终端销量指数医疗机构 */
  salesMedicalList: any[] = [];
  /** 终端销量指数OTC机构 */
  salesOtcList: any[] = [];
  constructor(public http: HttpClient, private _boardsService: BoardsService, private _dataSendService: DataSendService,) { }

  ngOnInit(): void {
    this._dataSendService.getData$.subscribe(res => {
      if (res.type === 'pureMarketTab') {
        this.time_type = res.data.key === 'month' ? 1 : res.data.key === 'quarter' ? 2 : 3
        this.reload()
        this.getCardList()
      }
    });
  }
  ngAfterViewInit(): void {
    this.mapChart = this.EC.init(document.getElementById('mapChart'), null, {
      renderer: 'svg',
    });

    this.registeRenderMap();
    this.scrollContent();
    window.addEventListener('resize', () => {
      this.resize();
      this.scrollContent();
    });
  }

  ngOnDestroy(): void {
    // 销毁地图实例
    this.mapChart.dispose();
  }

  /**
   * @description: 重载组件
   */
  reload(): void {
    this.registeRenderMap(true);
  }
  /** 滚动 */
  scrollContent(): void {
    clearInterval(this.timer);
    if (
      this.list.nativeElement.scrollHeight >
      this.list.nativeElement.offsetHeight - 33.5
    ) {
      this.timer = setInterval(() => {
        let first = this.salesMedicalList.shift();
        this.salesMedicalList.push(first);
      }, 3000);
    }
  }
  /**
   * @description: 注册渲染地图
   * @param {String} mapName 地图名称 同 option/series/map 一致
   * @param {Array} type 地图类型  country：国家级   province：省级   city：市级
   * @param {Object} specialAreas 特殊区域
   */
  registeRenderMap(isReload?: boolean): void {
    this.mapChart.showLoading({
      maskColor: 'rgba(0, 0, 0, 0.2)',
      textColor: '#fff',
    });

    const { type: mapType } = this.getMapLevelItem();
    let { name: mapName } = this.getMapLevelItem();

    const fileName = this.getGeoJsonFilename();

    this.getGeoJson(mapType, fileName).subscribe(geoJson => {
      //echart-hack 用于渲染南海诸岛
      mapName = mapName == '全国' || mapName == '中国' ? 'china' : mapName;
      // 注册地图
      //@ts-ignore
      echarts.registerMap(mapName, geoJson, {
        南海诸岛: {
          left: 125.5,
          top: 16.3,
          width: 7,
        },
        澳门: {
          left: 113.4,
          top: 20.9,
          width: 0.7,
        },
        香港: {
          left: 114.5,
          top: 21.3,
          width: 2,
        },
      });
      this.getStatistic(
        {
          area_code: this.areaCode,
          time_type: this.time_type,
          ...this.params,
        },
        (partData: any[]) => {
          // 绘制地图和红旗
          this.renderMap(mapName, partData, geoJson);
          this.mapChart.hideLoading();
        },
      );
    });
  }

  /**
   * @description: 绘制地图
   * @param {String} mapName 地图名称
   * @param {Array} partData 地图部分数据内容
   * @param {Object} geoJson 地图geoJson
   */
  renderMap(mapName: string, partData: any[], geoJson: any): void {
    const { seriesData, flagData } = this.getSeriesByPart(partData, geoJson);
    const visualMapMax = this.getVisualMapMax(seriesData);
    // 当前地图层级
    const level = this.mapLevelList.length;
    const chartOption = {
      geo: {
        show: true,
        map: mapName,
        roam: this.isScale,
        zoom: level === 1 ? 1.2 : 1, // 当前视角的缩放比例
        scaleLimit: {
          min: 0.7,
          max: 5,
        },
        label: {
          // 非高亮状态下的文本样式
          normal: {
            show: false,
            position: 'inside', // 文本标签显示的位置
            textStyle: {
              color: 'rgba(255,255,255,0.8)', // 文本颜色
              fontSize: 13,
            },
          },
          // 高亮状态下的文本样式
          emphasis: {
            show: false,
            textStyle: {
              color: '#fff', // 文本颜色
            },
          },
        },
        itemStyle: {
          // 非高亮状态下的地图块样式
          normal: {
            borderWidth: 1,
            borderColor: '#2969d9',
            areaColor: 'rgba(254,153,78,0)',
          },
          // 高亮状态下的地图块样式
          emphasis: {
            areaColor: '#225cbd',
          },
        },
      },
      tooltip: {
        trigger: 'item',
        showDelay: 0,
        transitionDuration: 0.2,
        formatter: (params: any) => {
          return params.data
            ? `${params.data.name}: ${params.data.value}家`
            : '';
        },
      },
      // 视觉映射
      visualMap: {
        show: this.showVisual,
        left: 'right',
        min: 0,
        max: visualMapMax,
        text: ['高', '低'],
        realtime: true,
        calculable: true,
        inRange: {
          color: '#0f378e', // 色阶范围
        },
        textStyle: {
          color: '#de5e60',
        },
        seriesIndex: 0, //指定取哪个系列的数据，即哪个系列的 series.data
      },
      series: [
        {
          geoIndex: 0,
          name: mapName,
          type: 'map',
          map: mapName,
          data: seriesData,
        },
        {
          name: '动效散点',
          coordinateSystem: 'geo',
          type: 'effectScatter', //涟漪特效动画的散点
          data: flagData,
          silent: true,
          encode: {
            value: 4,
          },
          symbolSize: 11,
          symbolOffset: [0, 0],
          rippleEffect: {
            scale: 3,
            brushType: 'fill',
          },
          itemStyle: {
            color: '#ff4e4a',
            shadowBlur: 6,
            shadowColor: '#333',
          },
          emphasis: {
            scale: true,
          },
          colorBy: 'data',
          showEffectOn: 'render',
          zlevel: 5,
          animation: true,
          animationDuration: 1000,
          animationDurationUpdate: 600,
          animationEasingUpdate: 'cubicInOut',
        },
        // {
        //   name: '红旗点',
        //   type: 'scatter',
        //   coordinateSystem: 'geo',
        //   geoIndex: 0,
        //   symbol: 'image://../../../../../assets/board/red-flag.png',
        //   symbolOffset: ['30%', '-70%'],
        //   // 30*(437/559)
        //   symbolSize: [23.45, 29],
        //   silent: true,
        //   label: {
        //     show: false,
        //     emphasis: {
        //       show: false,
        //     },
        //   },
        //   itemStyle: {
        //     color: '#ffffff',
        //     shadowBlur: 0,
        //   },
        //   zlevel: 10,
        //   data: flagData,
        //   animation: true,
        //   animationDuration: 1000,
        //   animationDurationUpdate: 600,
        //   animationEasingUpdate: 'cubicInOut',
        // },
      ],
      animation: true,
      animationDuration: 1000,
      animationDurationUpdate: 600,
      animationEasingUpdate: 'cubicInOut',
    };
    this.mapChart.setOption(chartOption, true);
    this.bindOnClickChart();
  }

  /**
   * @description: 根据 partData 和 geoJson 生成 seriesData
   * @param {Array} partData 地图需展示数据
   * @param {Array} geoJson 地图geoJson
   */
  getSeriesByPart(partData: any, geoJson: any): any {
    let seriesData: any[] = [],
      flagData: any[] = [];

    geoJson.features.map(({ properties }) => {
      const { name, adcode, cp, centroid, center } = properties;
      if (name) {
        const currData = partData.find(i => adcode == i.no);
        const value: number =
          currData && currData.value ? Number(currData.value) : 0;
        seriesData.push({
          name,
          adcode,
          value,
        });
        if (value > 0) {
          //中心点 优先级 cp优先级别最高(纠正偏差点)
          const coor = cp || centroid || center;
          const scatter = coor.concat(value);
          flagData.push({
            name,
            value: scatter,
          });
        }
      }
    });

    if (geoJson.attach) {
      geoJson.attach.map((item: any) => {
        const currData = partData.find(i => i.name === item);
        const value: number =
          currData && currData.value ? Number(currData.value) : 0;
        seriesData.push({
          item,
          value,
        });
      });
    }

    return { seriesData, flagData };
  }

  /**
   * @description: 根据seriesData 动态计算生成 visualMapMax
   * @param {Array} seriesData 地图数据内容
   */
  getVisualMapMax(seriesData: any): number {
    const maxValue = Math.max(...seriesData.map(item => item.value));
    return maxValue + 50;
  }

  // 绑定自定义单击事件
  bindOnClickChart(): void {
    this.mapChart.off('dblclick');
    this.mapChart.on('dblclick', (params: any) => {
      const {
        seriesName,
        name,
        data: { adcode: code },
      } = params;

      if (name === '南海诸岛') return;

      if (!code) return;

      const level: number = this.mapLevelList.length;

      // 判断为3级 (县级)，只刷新code 但不下钻四级地图
      if (level >= 3) {
        this.setAreaCode(code);

        this.mapLevelList.length >= 4 && this.mapLevelList.splice(3);

        this.mapLevelList.push({
          type: 'area',
          name,
          code,
        });
        return;
      }

      // 判断为2级 (市级 or 区级)，则无法下钻四级地图
      if (level === 2) {
        // 点击的是否是特殊区域，无法下钻三级，'北京', '天津', '上海', '重庆', '香港', '澳门', '台湾'
        if (SPECIALPROVINCES.includes(seriesName)) {
          return;
        }

        this.setAreaCode(code);

        this.mapLevelList.push({
          type: 'city',
          name,
          code,
        });

        this.registeRenderMap();
      }

      // 点击的是否是省级
      if (level === 1) {
        this.setAreaCode(code);

        this.mapLevelList.push({
          type: 'province',
          name,
          code,
        });
        this.registeRenderMap();
      }
    });
  }

  /**
   * @description: 切换层级
   * @param {number} level 层级(默认0)  0:"country" 1:"province" 2:"city"
   */
  switchMapLevel(level: number): any {
    let len = this.mapLevelList.length - 1;
    if (len > level) {
      while (len > level) {
        this.mapLevelList.splice(len, 1);
        len--;
      }
      const { code } = this.mapLevelList[this.mapLevelList.length - 1];

      this.setAreaCode(code || '');

      this.registeRenderMap();
    } else {
      console.error('地图层级错误(当前层级' + len + ')');
    }
  }

  /**
   * @description: 获取当前层级
   * @param {number} level 层级(默认最后一位) 0:"country" 1:"province" 2:"city"
   */
  getMapLevelItem(level?: number): MapLevel {
    if (!level && level !== 0) level = this.mapLevelList.length - 1;
    return this.mapLevelList[level];
  }

  /**
   * @description: 获取 geoJson 请求路径
   */
  getGeoJsonFilename(): string {
    const { type, code, name } = this.getMapLevelItem();
    switch (type) {
      case 'city':
        let { code: preCode, name: preName } = this.getMapLevelItem(1);
        // return [preCode, preName, code, name].join('-');
        return preCode + '/' + code;
      case 'province':
        // return [code, name].join('-');
        return code;
      default:
        return '';
    }
  }

  /**
   * @description: 获取地图区域的终端数
   */
  getStatistic(params: AreaCodeAndTypeForm, callback: Function) {
    this._boardsService.getPureSaleStatisticsByMapCode(params).subscribe(res => {
      if (res.code === 0) {
        if (typeof callback === 'function') {
          callback(res.data || []);
        }
      }
    });
  }

  setAreaCode(code: number | string): void {
    this.areaCode = code;

    this.onChange.emit({ areaCode: code });
  }

  /**
   * @description: 刷新echart尺寸
   */
  resize(): void {
    this.mapChart && this.mapChart.resize();
  }

  /**
   * @description: 获取地图坐标
   * @param {String} type 类型  country：国家级   province：省级   city：市级
   * @param {String} name 名称 城市名称
   */
  getGeoJson(type: String, name?: String): Observable<ResponseListData> {
    let url: String = '';
    if (type === 'city') {
      url = '100000/' + name;
    } else if (type === 'province') {
      url = '100000/' + name;
    } else {
      url = '100000';
    }
    return this.http.get('/assets/geoJsonColl/' + url + '.json', {
      responseType: 'json',
    });
  }
  getCardList() {
    this.getSalesMedical()
    this.getSalesOtc()
  }
  //终端销量指数医疗机构
  getSalesMedical() {
    let params = {
      area_code: this.areaCode,
      time_type: this.time_type,
      level_type: 1
    }
    this._boardsService.getTerminalSalesByLevel(params).subscribe(res => {
      let data: any = res.data
      this.salesMedicalList = data.result
    });
  }
  //终端销量指数OTC机构
  getSalesOtc() {
    let params = {
      area_code: this.areaCode,
      time_type: this.time_type,
      level_type: 2
    }
    this._boardsService.getTerminalSalesByLevel(params).subscribe(res => {
      let data: any = res.data
      this.salesOtcList = data.result
    });
  }
}
