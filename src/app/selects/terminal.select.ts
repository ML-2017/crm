import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 终端选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function terminalConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/alias/sys_terminal/select',
      modalSize: 1000,
      rowClassName: (item, i) => {
        const isdisabled = item.status == 0 ? 'red' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      resProcess: (item: any[]) => {
        return item.map(i => {
          //禁用
          i.disabled = i.status === 0;
          return i;
        });
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '终端名称',
          index: 'name',
          format: item => {
            return item.is_non_medical == 1
              ? `<span class="red">${item.name}</span>`
              : `<span>${item.name}</span>`;
          },
          width: '300px'
        },
        {
          title: '终端大类',
          index: 'type_name',
        },
        {
          title: '终端性质',
          index: 'property_name',
        },
        {
          title: '终端等级',
          index: 'level_name',
        },
        {
          title: '终端小类',
          index: 'category_name',
        },
        {
          title: '省',
          index: 'province_name',
        },
        {
          title: '市',
          index: 'city_name',
        },
        {
          title: '区(县)',
          index: 'district_name',
          format: item => {
            return `${item.district_name} ${item.status == 0 ? '禁用' : ''}`;
          },
        }
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '医院名称',
          index: 'name',
        },
        {
          title: '省',
          index: 'province_name',
        },
        {
          title: '市',
          index: 'city_name',
        },
        {
          title: '区(县)',
          index: 'district_name',
        },
      ],
    },
    config,
  );
}


/**
 * 拜访终端选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function terminalDrugstoreConfig(
  config,
  type?: 'checkbox' | 'radio',
): selectModal {
  return assign(
    <selectModal>{
      url: '/sales_behavior/drugstore_visit/pc/terminal',
      modalSize: 'lg',
      rowClassName: (item, i) => {
        const isdisabled = item.status == 0 ? 'red' : '';
        return i % 2 ? `${isdisabled} even` : isdisabled;
      },
      columns: [
        {
          type: type ? type : 'radio',
          title: 'ID',
          index: 'id',
        },
        {
          title: '终端名称',
          index: 'name',
        },
      ],
      showTable: [
        {
          title: 'ID',
          index: 'id',
        },
        {
          title: '终端名称',
          index: 'name',
        },
      ],
    },
    config,
  );
}
