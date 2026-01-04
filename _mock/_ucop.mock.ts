import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface UcopMockData extends BaseMock {

}
class UcopMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "year|+1": Mock.Random.date('yyyy'),
                "dept|+1": [
                  { id: 27, name: '营销中心' },
                  { id: 18, name: '金蓓贝事业部' },
                  { id: 2, name: 'KA事业部' },
                  { id: 25, name: '血塞通事业部' },
                  { id: 26, name: '医学部' },
                  { id: 19, name: '临床部' },
                ],
                "goods|+1": [
                    { id: 1209, name: '方盛牌75%单方乙醇消毒液', type: '290ml/瓶×16瓶/箱', unit: '瓶' },
                    { id: 1208, name: '75%单方乙醇消毒液', type: '70ml/瓶×110瓶/箱', unit: '瓶' },
                    { id: 1206, name: '75%单方乙醇消毒液', type: '3000ml×10瓶/箱', unit: '瓶' },
                    { id: 1205, name: '75%单方乙醇消毒液', type: '3000ml×12瓶/箱', unit: '瓶' },
                    { id: 1204, name: '方盛牌75%单方乙醇消毒液', type: '3000ml×5瓶/箱', unit: '瓶' },
                    { id: 1203, name: '方盛牌75%单方乙醇消毒液', type: '260ml/瓶×58瓶/箱', unit: '瓶' },
                ],
                "batch|+1": [
                    "235235",
                    "2345235",
                    "54544",
                    "SFW2424",
                    "SDFSF212",
                    "SFD354120",
                ],
                "certified_unit_price|+1": [
                    3434,
                    34345,
                    35353,
                    3453567,
                    8797,
                    5454,
                    45445,
                    5678,
                    45555,
                    556644,
                ],
                "gift_unit_price|+1": [
                    2323,
                    23424,
                    22323,
                    2323,
                    3424,
                    3333,
                    343444,
                    4564654,
                    46464,
                    30000,
                ],
                "memo|+1": [
                    "广东省湛江市开发区人民大道中39号湛江市龍科商贸有限公司",
                    "江西省樟树市仁和路8号",
                    "深圳",
                    "湖南省长沙市",
                    "青岛市城阳区204国道58号（山东省工艺品进出口集团仓储一公司院内）",
                    "湖南省长沙市",
                    "安徽省合肥市经济技术开发区合肥医药健康产业园3号楼",
                    "嘉兴市城南经济开发区成吉路50号",
                    "深圳",
                    "湖南省长沙市",
                ],
                "created_at|+1": Mock.Random.date(),
                '_auth|+1': {
                    'delete': true,
                    'edit': true,
                }
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let ucop = new UcopMock();
export const ucopRequest = {
    // 获取数据
    'GET /settlement/ucop/list': (req: MockRequest) => { 
        // debugger;
        return ucop.list(req.queryString);
    },
    // 添加数据列表
    'POST /settlement/ucop/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /settlement/ucop/:id': (req: MockRequest) => {
        return ucop.view(req.params.id);
    },
    // 保存数据
    'POST /settlement/ucop/:id': (req: MockRequest) => {
        ucop.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /settlement/ucop': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            ucop.remove(req.queryString.id);
        }
    },
};