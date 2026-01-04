import { selectModal } from '../shared/widgets/widgets.interface';
import { assign } from 'lodash';

/**
 * 部门选择
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function deptConfig(config, type?: 'checkbox' | 'radio'): selectModal {
    return assign(<selectModal>{
        url: '/uf/dept/select',
        filterId: 'cDepCode',
        filterName: 'cDepName',
        modalSize: 'md',
        columns: [
            { type: type ? type : 'radio', title: '部门编码', index: 'cDepCode' },
            { title: '部门名称', index: 'cDepName' },
        ],
    }, config);
}

/**
 * NCC 部门
 * @param {any} params 请求参数
 * @returns {selectModal}
 */
export function nccConfig(config, type?: 'checkbox' | 'radio'): selectModal {
  return assign(<selectModal>{
    url: '/ncc/department/select',
    tableConfig: {
      frontPagination: true,
    },
    modalSize: 1000,
    columns: [
        { type: type ? type : 'radio', title: 'NCC主键', index: 'ncc.pk' },
        { title: 'NCC编码', index: 'ncc.code' },
        { title: '部门名称', index: 'name' },
        { title: '部门所属公司', index: 'organize.name' },
    ],
  }, config);
}
