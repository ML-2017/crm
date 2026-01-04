import { HttpClient } from '@angular/common/http';
import {
  Component,
  Input,
  Output,
  OnInit,
  AfterViewInit,
  OnDestroy,
  HostListener,
  EventEmitter,
} from '@angular/core';
import { ResponseListData } from 'app/interface/basis.interface';
import { AreaCodeAndTypeForm } from '../../boards.interface';
import { BoardsService } from 'app/service/boards.service';
import * as echarts from 'echarts';
import { Observable } from 'rxjs';
import { SPECIALPROVINCES } from './province-rank-map.constant';

interface MapLevel {
  // 行政名称
  name: string;
  //行政编码
  code: string;
  //行政类型  country：国家级   province：省级   city：市级   area：区
  type: string;
}

@Component({
  selector: 'province-rank-map',
  templateUrl: './province-rank-map.component.html',
  styleUrls: ['./province-rank-map.component.less'],
})
export class ProvinceRankMapComponent implements OnInit, AfterViewInit, OnDestroy {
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
  chartOptionData: any
  // 日期标识 用来判断天改变
  flagDay: string = new Date().toLocaleDateString();
  //定时器
  timer: any = null;
  idx = 0
  visitList: any
  visitImgUrl: any = ''
  imgW: any = ''
  imgH: any = ''
  constructor(public http: HttpClient, private _boardsService: BoardsService) { }

  ngOnInit(): void {}
  /**
   * @description: 刷新页面
   */
  //打卡信息提示
  punchCardMsg() {
    if (this.visitList.length <= 0) return
    let idx = 0
    let locationList = []
    this.visitList.forEach(ele => {
      locationList.push({
        name: ele.province_name,
        value: [ele.longitue, ele.latitude]
      })
    });
    this.timer = setInterval(() => {
      let scatterData = [[locationList[idx].value[0] + 2, locationList[idx].value[1] + 2, this.visitList[idx]]]
      this.chartOptionData.series[1].data = scatterData
      this.chartOptionData.series[2].data = [locationList[idx]]
      this.mapChart.setOption(this.chartOptionData, true);
      this.visitImgUrl = this.visitList[idx].show_link
      idx++
      if (idx === this.visitList.length) {
        idx = 0
      }
    }, 5000);
  }
  ngAfterViewInit(): void {
    this.mapChart = this.EC.init(document.getElementById('mapChart'), null, {
      renderer: 'svg',
    });
    this.registeRenderMap();
  }

  ngOnDestroy(): void {
    // 销毁地图实例
    this.mapChart.dispose();
  }

  /**
   * @description: 重载组件
   */
  reload(): void {
    clearInterval(this.timer);
    this.registeRenderMap(true);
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
            show: true,
            position: 'inside', // 文本标签显示的位置
            textStyle: {
              color: 'rgba(255,255,255,0.8)', // 文本颜色
              fontSize: 13,
            },
          },
          // 高亮状态下的文本样式
          emphasis: {
            textStyle: {
              color: '#fff', // 文本颜色
            },
          },
        },
        itemStyle: {
          // 非高亮状态下的地图块样式
          normal: {
            // borderWidth: 2,
            borderColor: '#ffffff',
            areaColor: 'rgba(254,153,78,0)',
          },
          // 高亮状态下的地图块样式
          emphasis: {
            areaColor: 'rgb(254,153,78)',
          },
        },
      },
      // 视觉映射
      visualMap: {
        type: 'piecewise',
        pieces: [{
          min: 0,
          max: 0.9,
          label: '0',
          color: '#ACACAC'
        },
        {
          min: 1,
          max: 10,
          label: '1-10',
          color: '#2669C0'
        },
        {
          min: 10,
          max: 30,
          label: '10-30',
          color: '#8234EE'
        },
        {
          min: 30,
          max: 80,
          label: '30-80',
          color: '#EAC44F'
        },
        {
          min: 80,
          label: '>80',
          color: '#F57E34'
        },
        ],
        color: '#fff',
        textStyle: {
          color: '#fff',
        },
        visibility: 'off'
      },
      series: [
        {
          geoIndex: 0,
          name: mapName,
          type: 'map',
          map: mapName,
          data: seriesData,
        },
        //柱状体的主干
        // {
        //   type: 'lines',
        //   zlevel: 5,
        //   effect: {
        //     show: false,
        //     symbolSize: 5 // 图标大小
        //   },
        //   lineStyle: {
        //     height: 60,
        //     width: 4, // 尾迹线条宽度
        //     color: '#223984',
        //     opacity: 0.6, // 尾迹线条透明度
        //     curveness: 0 // 尾迹线条曲直度
        //   },
        //   label: {
        //     show: 0,
        //     position: 'end',
        //     formatter: '400'
        //   },
        //   silent: true,
        //   data: []
        // },
        // 柱状体的顶部
        {
          type: 'scatter',
          coordinateSystem: 'geo',
          geoIndex: 0,
          zlevel: 5,
          label: {
            normal: {
              show: true,
              formatter: function (params) {
                let province_name = params.data[2].province_name;
                let manager_name = params.data[2].manager_name;
                let matter_type = params.data[2].matter_type;
                let matter_name = ''
                if (matter_type == 1) {
                  matter_name = '客户'
                } else if (matter_type == 2) {
                  matter_name = '医院'
                } else if (matter_type == 3) {
                  matter_name = '商业'
                } else if (matter_type == 4) {
                  matter_name = '药店'
                }
                let visit_time = params.data[2].visit_time;
                let visit_name = params.data[2].visit_name;
                let visit_address = params.data[2].visit_address
                let text = province_name + '　' + manager_name + '/' + matter_name + '\n' + visit_time + '\n' + visit_name + '\n' + visit_address
                return text;
              },
              textStyle: {
                fontSize: 12,
                color: '#ffffff',
                align: "left",
                lineHeight: 20,
                textBorderColor: "#ff3861", // 文字本身的描边颜色。
                textBorderWidth: 5, // 文字本身的描边宽度。
                textShadowColor: "transparent", // 文字本身的阴影颜色。
              },
              rich: {}
            },
            emphasis: {
              show: true
            }
          },
          itemStyle: {
            color: '#ffffff',
            opacity: 1,
          },
          symbol: '',
          symbolSize: [0, 0],
          symbolOffset: [0, 0],
          z: 999,
          data: [],
        },
        {
          name: '定位点',
          type: 'scatter',
          coordinateSystem: 'geo',
          geoIndex: 0,
          symbol: 'image://../../../../../assets/board/dingwei.png',
          symbolOffset: ['3%', '-40%'],
          // 30*(437/559)
          symbolSize: [23.45, 29],
          silent: true,
          label: {
            show: false,
            emphasis: {
              show: false,
            },
          },
          itemStyle: {
            color: '#ffffff',
            shadowBlur: 0,
          },
          zlevel: 10,
          data: [],
          animation: true,
          animationDuration: 1000,
          animationDurationUpdate: 600,
          animationEasingUpdate: 'cubicInOut',
        },
      ],
      animation: true,
      animationDuration: 1000,
      animationDurationUpdate: 600,
      animationEasingUpdate: 'cubicInOut',
    };
    this.chartOptionData = chartOption
    this.mapChart.setOption(chartOption, true);
    this.bindOnClickChart();
    this.punchCardMsg()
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
        const value: number = currData && currData.value ? Number(currData.value) : 0;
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
    this.mapChart.off('click');
    this.mapChart.on('click', (params: any) => {
      return //暂时不做下钻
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

        this.mapLevelList.length >= 4 && this.mapLevelList.splice(3)

        this.mapLevelList.push({
          type: 'area',
          name,
          code,
        });

        console.log(this.mapLevelList);
        return;
      };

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
    this._boardsService.getMapVisitList().subscribe(res => {
      if (res.code === 0) {
        if (typeof callback === 'function') {
          let data: any = res.data
          this.visitList = data.map_list
          callback(data.province_rank || []);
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
    // this.imgW = `${this.params.mapWH.mapW / 5.47}px`
    // this.imgH = `${this.params.mapWH.mapH / 4.07}px`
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
}
