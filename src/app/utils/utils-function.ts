import { STColumnFilterMenu } from '@delon/abc';
import { SFSchemaEnumType } from '@delon/form';
import { UnitInterface } from 'app/interface/basis.interface';
import { pickBy, isNull, chunk } from 'lodash';

/**
 * 转换生产厂家数据
 * @param {any[]} items
 * @returns {STColumnFilterMenu[]}
 */
export function transformFactoryFilter(items: any[]): STColumnFilterMenu[] {
  if (items) {
    return items.map(m => {
      return { text: m.name, value: m.id };
    });
  }
  return [];
}

/**
 * 转换生产厂家数据
 * @param {any[]} items
 * @returns {SFSchemaEnumType[]}
 */
export function transformFactorySelect(items: any[]): SFSchemaEnumType[] {
  if (items) {
    return items.map(m => {
      return { label: m.name, value: m.id };
    });
  }
  return [];
}

/**
 * 转换部门数据
 * @param {any[]} items
 * @returns {STColumnFilterMenu[]}
 */
export function transformGoodsDeptFilter(items: any[]): STColumnFilterMenu[] {
  if (items) {
    return items.map(m => {
      return { text: m.name, value: m.dept_id };
    });
  }
  return [];
}

/**
 * 系统选项数据转换
 * @param {any[]} items
 * @returns {STColumnFilterMenu[]}
 */
export function transformDdlFilter(items: any[]): STColumnFilterMenu[] {
  if (items) {
    return items.map(m => {
      return { text: m.label, value: m.value };
    });
  }
  return [];
}

/**
 * 别名分类
 * @param {any[]} items
 * @returns {SFSchemaEnumType[]}
 */
export function transformAliasTypeSelect(items: any[]): SFSchemaEnumType[] {
  if (items) {
    return items.map(m => {
      return { label: m.name, value: m.id };
    });
  }
  return [];
}

/**
 * 转换医院网络状态数据
 * @param {any[]} items
 * @returns {STColumnFilterMenu[]}
 */
export function transformHospitalnetFilter(items: any[]): STColumnFilterMenu[] {
  if (items) {
    return items.map(m => {
      return { text: m.label, value: m.value };
    });
  }
  return [];
}
/**
 * 转换类型STColumnFilterMenu
 * @param {any[]} items 原始数据
 * @param {string} label 标签
 * @param {string} value 值
 * @returns {STColumnFilterMenu[]}
 */
export function transformSTColumnFilterMenu(
  items: any[],
  label: string,
  value: string,
): STColumnFilterMenu[] {
  if (items) {
    return items.map(m => {
      return { text: m[label], value: m[value] };
    });
  }
  return [];
}
/**
 * 转换类型SFSchemaEnumType
 * @param {any[]} items 原始数据
 * @param {string} label 标签
 * @param {string} value 值
 * @returns {SFSchemaEnumType[]}
 */
export function transformSFSchemaEnumType(
  items: any[],
  label: string,
  value: string,
): SFSchemaEnumType[] {
  if (items) {
    return items.map(m => {
      return { label: m[label], value: m[value] };
    });
  }
  return [];
}
/**
 * 转换对象属性点嵌套写法
 * @param {object} obj
 * @param {string} fields
 * @returns {any}
 */
export function getNestAttribute(obj: object, fields: string): any {
  let fruit = null;
  fields.split('.').forEach(val => {
    if (typeof obj[val] !== 'object' || !(obj[val] instanceof Object)) {
      fruit = obj[val];
    } else {
      fruit = obj = obj[val];
    }
  });
  return fruit;
}

/**
 * 转换为浮点数
 * @param {string} value 需要转换的值
 */
export function transformFloat(value: string): number {
  return parseFloat(value);
}

/**
 * 类似 `_.get`，根据 `path` 获取安全值
 * jsperf: https://jsperf.com/es-deep-getttps://jsperf.com/es-deep-get
 *
 * @param obj 数据源，无效时直接返回 `defaultValue` 值
 * @param path 若 `null`、`[]`、未定义及未找到时返回 `defaultValue` 值
 * @param defaultValue 默认值
 */
export function deepGet(
  obj: any | null,
  path: string | string[] | null | undefined,
  defaultValue?: any,
): any {
  defaultValue = null;
  if (!obj || path == null || path.length === 0) return defaultValue;
  if (!Array.isArray(path)) {
    path = ~path.indexOf('.') ? path.split('.') : [path];
  }
  if (path.length === 1) {
    const checkObj = obj[path[0]];
    return typeof checkObj === 'undefined' ? defaultValue : checkObj;
  }
  const res = path.reduce((o, k) => (o || {})[k], obj);
  return typeof res === 'undefined' ? defaultValue : res;
}

/**
 * 筛选对象指定属性为数组类型的,并取第一个元素作为其值
 * @param {object} obj 要被遍历的对象
 * @param {string[]} keys 指定被筛选对象属性key
 * @returns {object} 返回被修改后的对象
 */
export function ForFilterObjAttr(obj: object, keys: string[]): any {
  keys.forEach((val: string) => {
    if (val in obj) {
      obj[val] = obj[val];
    }
  });
  return obj;
}

/**
 * 布尔值转换
 * @param {boolean} bool 参照的布尔值
 * @param {object} value 要转换的值
 * @returns {any}
 */
export function transformBoolean(
  bool: boolean,
  value?: { ok: string; no: string },
) {
  if (!value) {
    return bool ? '是' : '否';
  }
  return bool ? value.ok : value.no;
}

/**
 * 省市区数据ID转换对应字段参数
 * @param {numbern[]} ids
 */
export function transformRegion(ids: number[]) {
  if (ids) {
    const params = {
      province_id: ids[0],
      city_id: ids[1],
      district_id: ids[2],
    };
    return pickBy(params, v => !isNull(v) && v !== '' && !!v);
  } else {
    return ids;
  }
}

/**
 * 文件上传数据转换
 * @param {any[]} items
 * @returns {UploadFile[]}
 */
export function transformUploadFile(items: any[]): any[] {
  return items.map(item => {
    return {
      uid: String(Math.random() * 1000),
      id: item.id,
      type: 'image/png',
      url: item.show_path,
      name: item.file_name,
      filename: item.file_name,
      size: parseInt(item.file_size),
    };
  });
}

/**
 * 转换成[tree-select]组件结构数据
 * @returns {SFSchemaEnumType}
 */
export function deepEachTreeSelect(items): SFSchemaEnumType[] {
  return items.map(item => {
    if (item.children && item.children != null) {
      return {
        title: item.label,
        value: item.value,
        key: item.value,
        children: deepEachTreeSelect(item.children),
      };
    } else {
      return {
        title: item.label,
        value: item.value,
        key: item.value,
        isLeaf: true,
      };
    }
  });
}

/**
 * 千分符转换
 * @param {string|number} value
 * @return {string}
 */
export function formatCash(value: string | number) {
  const v = typeof value === 'string' ? parseFloat(value) : value;
  return v.toLocaleString();
}

/**
 * 获取文件后缀名
 * @param {string} filelink
 * @returns {string}
 */
export function getExtension(filelink: string): string {
  if (typeof filelink !== 'string') return null;
  let ext = null;
  const i = filelink.lastIndexOf('.');
  if (i > -1) {
    ext = filelink.substring(i);
  }
  return ext.toLowerCase();
}

/**
 * 根据后缀检测是否为图片格式
 * @param {string} filename
 * @returns {boolean}
 */
export function isImg(filename: string): boolean {
  const imgExt = ['.png', '.jpg', '.jpge', '.bmp', '.gif', '.tif'],
    ext = getExtension(filename);
  return imgExt.includes(ext) ? true : false;
}

/**
 * 系统选项: 根据值提取显示值
 * @param {any[]} ddlArr 数组集合
 * @param {number} value 选项值
 * @param {string}
 * */
export function getSysDdlShowName(ddlArr, value): string {
  if (Array.isArray(ddlArr)) {
    return ddlArr.filter(f => f.value == value)[0].label;
  }
  return '';
}

/**
 * 年份生成
 * @param {number} min 最小生成年份
 * @param {number} max 最大生成年份
 */
export function year(min?: number, max: number = 10): number[] {
  const y = [],
    my = new Date(),
    endYear = my.getFullYear() + max;
  if (min) {
    for (let i = min; i <= endYear; i++) {
      y.push(i);
    }
  } else {
    for (let i = endYear - 30; i <= endYear; i++) {
      y.push(i);
    }
  }
  return y;
}

/** 月份生成 */
export function month(): string[] {
  const m = [];
  for (let i = 1; i <= 12; i++) {
    if (i < 10) {
      m.push('0' + i);
    } else {
      m.push(i + '');
    }
  }
  return m;
}

/**
 * 过滤特殊字符转义
 * @param {string} str
 * @returns {string}
 */
export function filterStr(str: string): string {
  str += '';
  str = str.replace(/%/g, '%25');
  str = str.replace(/\+/g, '%2B');
  str = str.replace(/ /g, '%20');
  str = str.replace(/\//g, '%2F');
  str = str.replace(/\?/g, '%3F');
  str = str.replace(/&/g, '%26');
  str = str.replace(/\=/g, '%3D');
  str = str.replace(/#/g, '%23');
  return str;
}

/**
 * 将对象转换为URL参数
 * @param {object} paramObj
 * @returns {string}
 */
export function formateObjToParams(paramObj: object): string {
  const sdata = [];
  for (const attr in paramObj) {
    if (attr) {
      sdata.push(`${attr}=${filterStr(paramObj[attr])}`);
    }
  }
  return sdata.join('&');
}

/**
 * 将数组拆分成多个长度区块
 * @param {any[]} array 数组源
 * @param {number} size 区块长度
 * @returns {any[]}
 */
export function chunks(array: any[], size: number): any[] {
  if (!Array.isArray(array)) return array;
  return chunk(array, size);
}

/**
 * @description: 大数据格式化
 * @param {String | Number} num 需要格式化的数字
 * @param {UnitInterface} unitList 转换规则
 * @param {boolean} toInteger 是否取整
 */
export function formatNumber(
  num: number | string,
  unitList?: UnitInterface[],
  toInteger?: boolean,
): { value: number; unit: string; unitI18n: string } {
  if (typeof num == 'string') {
    num = Number(num);
  }
  // 默认转换规则
  if (!unitList || !unitList.length) {
    unitList = [
      { min: 10000, scale: 4, unit: 'W', unitI18n: '万' },
      { min: 10000 * 10000, scale: 8, unit: 'WW', unitI18n: '亿' },
    ];
  }
  const obj = { value: 0, unit: '', unitI18n: '' };
  //数组min降序排序
  const _unitList: UnitInterface[] = unitList.sort((a, b) => {
    return b.min - a.min;
  });

  if (unitList && _unitList.length) {
    for (let i = 0; i < _unitList.length; i++) {
      let { min, unitI18n, unit, scale } = _unitList[i];

      //判断num大于min 转换
      if (Math.abs(num) > min) {
        obj.value = toInteger
          ? Math.floor(num / Math.pow(10, scale))
          : Math.floor((num / Math.pow(10, scale)) * 100) / 100;
        obj.unit = unit;
        obj.unitI18n = unitI18n;
        return obj;
      }
    }
  }

  obj.value = toInteger ? Math.floor(num) : num;
  //未转换默认输出num
  return obj;
}

/**
 * @description: 大数据格式化 返回字符串
 * @param {String | Number} num 需要格式化的数字
 * @param {UnitInterface} unitList 转换规则
 */
export function formatNumber2str(
  num: number | string,
  unitList?: UnitInterface[],
  toInteger?: boolean,
): string {
  const { value, unitI18n } = formatNumber(num, unitList, toInteger);
  return `${value}${unitI18n}`;
}

/**
 * 遍历children形式数据
 * @param data 需要遍历的数组
 * @param callback 回调
 * @param childKey children字段名
 */
export function eachTreeData(data, callback, childKey = 'children'): void {
  if (!data || !data.length) {
    return;
  }
  data.forEach(d => {
    if (callback(d) !== false && d[childKey]) {
      eachTreeData(d[childKey], callback, childKey);
    }
  });
}

/**
 * 处理树形数据
 * @param data 需要处理的数据
 * @param formatter 处理器
 * @param childKey children字段名
 * @returns {[]} 处理后的数据
 */
export function formatTreeData(data, formatter, childKey = 'children'): any[] {
  let result = [];
  if (data && data.length) {
    data.forEach(d => {
      let item = formatter(d);
      if (item !== false) {
        if (item[childKey]) {
          item[childKey] = formatTreeData(item[childKey], formatter, childKey);
        } else {
          delete item[childKey];
        }
        result.push(item);
      }
    });
  }
  return result;
}

/**
 * @description 过滤对象空值
 * @param {any} obj
 */
export function filterObjEmpty(obj) {
  const keys = Object.keys(obj);
  if (Array.isArray(keys)) {
    keys.forEach(key => {
      if (obj[key] === undefined || obj[key] === '' || obj[key] === null || obj[key].length <= 0) {
        delete obj[key];
      }
    });
  }
  return obj;
}

/**
 * @description UTC-->标准时间
 * @param {string} UTCDateString
 */
export function timeChange(UTCDateString) {
  if (!UTCDateString) {
    return '-';
  }
  function formatFunc(str) {
    return str > 9 ? str : '0' + str;
  }
  var date2 = new Date(UTCDateString);
  var year = date2.getFullYear();
  var mon = formatFunc(date2.getMonth() + 1);
  var day = formatFunc(date2.getDate());
  var hour = date2.getHours();
  hour = formatFunc(hour);
  var min = formatFunc(date2.getMinutes());
  var sec = formatFunc(date2.getSeconds());
  var dateStr =
    year + '-' + mon + '-' + day + ' ' + hour + ':' + min + ':' + sec;
  return dateStr;
}

/**计算时间差 */
export function daysBetween(date1, date2) {
  const oneDay = 24 * 60 * 60 * 1000; // 每天的毫秒数
  const firstDate: any = new Date(date1);
  const secondDate: any = new Date(date2);

  // 计算时间差
  const diffTime = Math.abs(firstDate - secondDate);
  // 将差值转换为天数
  return Math.round(diffTime / oneDay);
}
