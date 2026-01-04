import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 用户(ERP)选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function ufUserConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/uf/sync/user/list',
    modalSize: 'md',
    columns: [
      { type: type ? type : 'radio', title: 'ID', index: 'id' },
      { title: '区域经理名称', index: 'name' },
      { title: '所属公司', index: 'organize.name' },
      { title: 'NCC部门', index: 'department.name' },
    ],
  }, config);
}

/**
 * 北极星用户选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function userConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/user/select',
    modalSize: 'md',
    params: {
      status: 1,
    },
    columns: [
      { type: type ? type : 'radio', title: 'ID', index: 'id' },
      { title: '区域经理名称', index: 'name' },
      { title: '部门', index: 'dept_name' },
    ],
  }, config);
}

/**
 * 医院上量指标用户选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function hospitalUserSelectConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/sales_behavior/batch_sale_record/pc/select_user',
    modalSize: 'lg',
    columns: [
      { type: type ? type : 'radio', title: 'ID', index: 'id' },
      { title: '姓名', index: 'name' },
      { title: '账号', index: 'username' },
      { title: '所属部门', index: 'dept_name' },
      {
        title: 'ERP经办人', index: 'uf_managers',
        format: (item) => {
          return item.uf_managers.map(m => m.name).join('，');
        }
      },
    ],
  }, config);
}

/**
 * 开单人选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function transferUserConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/user/list',
    filterId: 'id',
    filterName: 'name',
    modalSize: 'md',
    columns: [
      { type: type ? type : 'radio', title: 'ID', index: 'id' },
      { title: '姓名', index: 'name' },
      { title: '所属部门', index: 'dept_name' },
    ],
  }, config);
}

/**
 * 北极星用户选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function excludingCurrentUsersConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/dept/get_excluding_current_users',
    modalSize: 'md',
    columns: [
      { type: type ? type : 'radio', title: 'ID', index: 'id' },
      { title: '姓名', index: 'name' },
    ],
  }, config);
}
