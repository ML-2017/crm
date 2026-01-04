import { filter } from 'rxjs/operators';
import { Observable, fromEvent, of } from 'rxjs';
import { map, takeWhile } from 'rxjs/operators';
import { deepCopy } from '@delon/util';
import { SFUISchemaItem, SFUISchemaItemRun } from '@delon/form';
import { SFSchema, SFSchemaDefinition, SFSchemaEnum } from '@delon/form';
import { whiteRoute } from '../core/route/white-route';

// 监听窗口变化
export const windowResize = fromEvent(window, 'resize');

export const FORMATMAPS = {
  'date-time': {
    widget: 'date',
    showTime: true,
    format: 'YYYY-MM-DDTHH:mm:ssZ',
  },
  date: { widget: 'date', format: 'YYYY-MM-DD' },
  'full-date': { widget: 'date', format: 'YYYY-MM-DD' },
  time: { widget: 'time' },
  'full-time': { widget: 'time' },
  week: { widget: 'date', mode: 'week', format: 'YYYY-WW' },
  month: { widget: 'date', mode: 'month', format: 'YYYY-MM' },
  uri: { widget: 'upload' },
  email: { widget: 'autocomplete', type: 'email' },
  color: { widget: 'string', type: 'color' },
  '': { widget: 'string' },
};

/**
 * cascader 拆分级联字段
 * @param {any[]} arr 需要分割的原始数组
 * @param {object} fieldArr 拆分后的字段
 */
export function regionExcision(obj: object, fieldArr: string[]) {
  fieldArr.forEach((value, key) => {
    obj[value] = obj && obj['cascader'][key];
  });
  if (obj['cascader']) {
    delete obj['cascader'];
  }
  return obj;
}

/**
 * 从一个对象筛选指定的属性
 * @param {string[]} keys 要筛选的属性名
 * @param {object} data 被筛选的对象
 * @returns {object} 返回被筛选后的对象
 */
export function filterAttr(keys: string[], data: object): any {
  const obj: object = {};
  if (data && keys) {
    keys.forEach(val => {
      if (val in data) {
        obj[val] = data[val];
      }
    });
  }
  return obj;
}

/**
 * 拼合地区ID
 * @param {object} oldObj 省份ID
 * @param {string[]} mergekeys 省市区key值
 * @param {string} newKey 最终合成属性key值
 */
export function mergeRegionId(
  oldObj: object,
  mergekeys: string[],
  newKey: string,
): object {
  const arr: number[] = [];
  mergekeys.forEach(val => {
    if (oldObj[val] && typeof oldObj[val] !== 'object') {
      arr.push(typeof val === 'number' ? val : parseInt(oldObj[val]));
    }
  });
  return Object.assign(oldObj, { [newKey]: arr });
}

/**
 * 合并级联字段, 会移除 arr 中的属性, 追加 newAttrName 新属性名
 * @param {object} obj 对比对象
 * @param {string[]} arr 需要合并的对象属性
 * @param {string} str 最终要合并生成的对象属性
 * @returns {object} 返回新的合并对象
 */
export function mergeAttribute(
  obj: object,
  arr: string[],
  newAttrName: string,
): object {
  const newArr = [];
  arr.forEach((v, key) => {
    newArr[key] = obj[v];
    delete obj[v];
  });
  obj[newAttrName] = newArr;
  return obj;
}

/**
 * 比较筛选去掉多余属性
 * @param {object} obj1 参照对象
 * @param {object} obj2 需要去重的对象
 * @returns {object} 返回新的对象
 */
export function compareWeightObj(obj1: object, obj2: object): object {
  const keys = Object.keys(obj1);
  const newObj: object = {};
  keys.forEach((value: string) => {
    newObj[value] = obj2[value];
  });
  return newObj;
}

export function isBlank(o: any) {
  return o == null;
}

export function toBool(value: any, defaultValue: boolean) {
  return value == null ? defaultValue : `${value}` !== 'false';
}

export function di(...args) {
  // tslint:disable-next-line:no-console
  console.warn(...args);
}

/** 根据 `$ref` 查找 `definitions` */
function findSchemaDefinition($ref: string, definitions: SFSchemaDefinition) {
  const match = /^#\/definitions\/(.*)$/.exec($ref);
  if (match && match[1]) {
    // parser JSON Pointer
    const parts = match[1].split('/');
    let current: any = definitions;
    for (let part of parts) {
      part = part.replace(/~1/g, '/').replace(/~0/g, '~');
      if (current.hasOwnProperty(part)) {
        current = current[part];
      } else {
        throw new Error(`Could not find a definition for ${$ref}.`);
      }
    }
    return current;
  }
  throw new Error(`Could not find a definition for ${$ref}.`);
}

/**
 * 返回指定元素宽高
 */
export function returnELSize(selector: string): string {
  const elment = document.querySelector(selector);
  return elment ? `${elment.clientWidth}px` : null;
}

/**
 * 取回Schema，并处理 `$ref` 的关系
 */
export function retrieveSchema(
  schema: SFSchema,
  definitions: SFSchemaDefinition = {},
): SFSchema {
  if (schema.hasOwnProperty('$ref')) {
    const $refSchema = findSchemaDefinition(schema.$ref, definitions);
    // remove $ref property
    const { $ref, ...localSchema } = schema;
    return retrieveSchema({ ...$refSchema, ...localSchema }, definitions);
  }

  return schema;
}

/**
 * 监听按键
 * @param {number} value
 */
export function listenKey(value: number): Observable<KeyboardEvent> {
  return fromEvent(document.body, 'keyup').pipe(
    filter((v: KeyboardEvent) => v.keyCode === value),
  );
}

export function resolveIf(schema: SFSchema, ui: SFUISchemaItemRun): SFSchema {
  if (!(schema.hasOwnProperty('if') && schema.hasOwnProperty('then'))) return;

  if (!schema.if.properties)
    throw new Error(`if: does not contain 'properties'`);

  const allKeys = Object.keys(schema.properties),
    ifKeys = Object.keys(schema.if.properties);
  detectKey(allKeys, ifKeys);
  detectKey(allKeys, schema.then.required);
  schema.required = schema.required.concat(schema.then.required);
  const hasElse = schema.hasOwnProperty('else');
  if (hasElse) {
    detectKey(allKeys, schema.else.required);
    schema.required = schema.required.concat(schema.else.required);
  }

  const visibleIf: any = {};
  const visibleElse: any = {};
  ifKeys.forEach(key => {
    const cond = schema.if.properties[key].enum;
    visibleIf[key] = cond;
    if (hasElse) visibleElse[key] = (value: any) => !cond.includes(value);
  });

  schema.then.required.forEach(key => (ui[`$${key}`].visibleIf = visibleIf));
  if (hasElse)
    schema.else.required.forEach(
      key => (ui[`$${key}`].visibleIf = visibleElse),
    );

  return schema;
}

function detectKey(keys: string[], detectKeys: string[]) {
  detectKeys.forEach(key => {
    if (!keys.includes(key)) {
      throw new Error(`if: properties does not contain '${key}'`);
    }
  });
}

export function orderProperties(properties: string[], order: string[]) {
  if (!Array.isArray(order)) return properties;
  const arrayToHash = arr =>
    arr.reduce((prev, curr) => {
      prev[curr] = true;
      return prev;
    }, {});
  const errorPropList = arr => `property [${arr.join(`', '`)}]`;

  const propertyHash = arrayToHash(properties);
  const orderHash = arrayToHash(order);
  const extraneous = order.filter(prop => prop !== '*' && !propertyHash[prop]);
  if (extraneous.length) {
    throw new Error(
      `ui schema order list contains extraneous ${errorPropList(extraneous)}`,
    );
  }
  const rest = properties.filter(prop => !orderHash[prop]);
  const restIndex = order.indexOf('*');
  if (restIndex === -1) {
    if (rest.length) {
      throw new Error(
        `ui schema order list does not contain ${errorPropList(rest)}`,
      );
    }
    return order;
  }
  if (restIndex !== order.lastIndexOf('*')) {
    throw new Error(
      'ui schema order list contains more than one wildcard item',
    );
  }
  const complete = [...order];
  complete.splice(restIndex, 1, ...rest);
  return complete;
}

export function getEnum(
  list: any[],
  formData: any,
  readOnly: boolean,
): SFSchemaEnum[] {
  if (isBlank(list) || !Array.isArray(list) || list.length === 0) return [];
  if (typeof list[0] !== 'object') {
    list = list.map((item: any) => {
      return <SFSchemaEnum>{ label: item, value: item };
    });
  }
  if (formData) {
    if (!Array.isArray(formData)) formData = [formData];
    list.forEach((item: SFSchemaEnum) => {
      if (~formData.indexOf(item.value)) item.checked = true;
    });
  }
  // fix disabled status
  if (readOnly) {
    list.forEach((item: SFSchemaEnum) => (item.disabled = true));
  }
  return list;
}

export function getCopyEnum(list: any[], formData: any, readOnly: boolean) {
  return getEnum(deepCopy(list || []), formData, readOnly);
}

export function getData(
  schema: SFSchema,
  ui: SFUISchemaItem,
  formData: any,
  asyncArgs?: any,
): Observable<SFSchemaEnum[]> {
  if (typeof ui.asyncData === 'function') {
    return ui.asyncData(asyncArgs).pipe(
      takeWhile(() => ui.__destroy !== true),
      map((list: any) => getEnum(list, formData, schema.readOnly)),
    );
  }
  return of(getCopyEnum(schema.enum, formData, schema.readOnly));
}

/**
 * 数字转成汉字
 * @params num 要转换的数字
 * @return 汉字
 * */
export function toChinesNum(num: number) {
  const _num = num.toString();
  if (_num.match(/\D/) || _num.length >= 14) return '';
  let zhArray = [
    '零',
    '一',
    '二',
    '三',
    '四',
    '五',
    '六',
    '七',
    '八',
    '九',
    '十',
  ]; // 数字对应中文
  let baseArray = [
    '',
    '十',
    '百',
    '千',
    '万',
    '十',
    '百',
    '千',
    '亿',
    '十',
    '百',
    '千',
    '万',
  ]; //进位填充字符，第一位是 个位，可省略
  let string = String(num)
    .split('')
    .reverse()
    .map((item, index) => {
      // 把数字切割成数组并倒序排列，然后进行遍历转成中文
      // 如果当前位为0，直接输出数字， 否则输出 数字 + 进位填充字符
      item =
        Number(item) == 0
          ? zhArray[Number(item)]
          : zhArray[Number(item)] + baseArray[index];
      return item;
    })
    .reverse()
    .join(''); // 倒叙回来数组，拼接成字符串
  string = string.replace(/^一十/, '十'); // 如果以 一十 开头，可省略一
  string = string.replace(/零+/, '零'); // 如果有多位相邻的零，只写一个即可
  return string;
}

/**
 * 分子公司过滤所属公司 资金
 * @param {any} data 被筛选的数组
 * @returns {any} 返回被筛选后的数组
 */
export function filterSysCompany(data: any): any {
  const list = [];
  data.forEach(ele => {
    if (ele.need_fund_manage === 1) {
      list.push(ele);
    }
  });
  return list;
}

/**
 * 分子公司过滤所属公司 库存
 * @param {any} data 被筛选的数组
 * @returns {any} 返回被筛选后的数组
 */
export function filterStockSysCompany(data: any): any {
  const list = [];
  data.forEach(ele => {
    if (ele.need_stock_manage === 1) {
      list.push(ele);
    }
  });
  return list;
}

/**
 * 分子公司过滤所属公司 资金 并且type=1
 * @param {any} data 被筛选的数组
 * @returns {any} 返回被筛选后的数组
 */
export function filterFundSysCompany(data: any): any {
  const list = [];
  data.forEach(ele => {
    if (ele.need_fund_manage === 1 && ele.type === 1) {
      list.push(ele);
    }
  });
  return list;
}

/**
 * 判断当前路由是否存在于白名单
 * @returns {boolean}
 */
export function isRouteWhite(): boolean {
  const hash = window.location.hash;
  return whiteRoute.some(s => hash.indexOf(s) !== -1);
}
