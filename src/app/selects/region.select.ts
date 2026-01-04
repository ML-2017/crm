import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 城市选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function citysConfig(config, type?: 'checkbox' | 'radio'): selectModal {
    return assign(<selectModal>{
        url: '/city/select',
        modalSize: 'md',
        placeholder: '请选择城市',
        columns: [
        {
            type: type ? type : 'radio',
            title: 'ID',
            index: 'id',
        },
        {
            title: '城市',
            index: 'name',
        },
        {
            title: '所属省份',
            index: 'province_name',
        },
        ],
    }, config);
}

/**
 * 省份
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function provinceConfig(config): selectModal {
    return assign(<selectModal>{
        url: '/province/list',
        modalSize: 600,
        columns: [
          {
            type: 'radio',
            title: 'ID',
            index: 'id',
          },
          {
            title: '省份',
            index: 'name',
          },
        ],
    }, config);
  }