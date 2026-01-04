import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface drugStoreMockData extends BaseMock {

}
class DrugStoreMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|1-100": 100,
                "name|+1": [
                  "津湘大药房桃花江中心医院店",
                  "津湘大药房朝阳店",
                  "湖北中枢药业有限公司谷城中医院店"
                ],
                'region|+1': [
                    '湖南省/益阳市/桃江县',
                    '湖南省/益阳市/赫山区',
                    '四川省/凉山彝族自治州/西昌市',
                ],
                'address|+1': [
                    '望花区海城二街煤联4#B号',
                    '太子河区荣兴路122-2号',
                    '明山区解放北路19号',
                ],
                'user|+1': [
                    '湖南妇儿线/曾珍',
                    '湖北办事处/盛琼艳',
                    '四川办事处/詹吟',
                ],
                'memo|+1': [
                    '直营68家,加盟200家',
                    '直营330家',
                    '直营24家',
                ],
                'status|+1': [
                    0,
                    1,
                ],
                'created_at': Mock.mock('@date'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}




let drugStore = new DrugStoreMock();
export const drugStoreRequest = {
    // 获取数据
    'GET /basis/drug-store': (req: MockRequest) => { 
        return drugStore.list(req.queryString);
    },
    // 获取数据
    'GET /basis/drug-store/edit/:id': (req: MockRequest) => {
        // return factory.edit(req.params.id);
    },
    // 添加数据列表
    'POST /basis/drug-store/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /basis/drug-store/:id': (req: MockRequest) => {
        return drugStore.view(req.params.id);
    },
    // 保存数据
    'POST /basis/drug-store/:id': (req: MockRequest) => {
        drugStore.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /basis/drug-store': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            drugStore.remove(req.queryString.id);
        }
    },
};