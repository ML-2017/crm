import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep, remove, find, isEmpty, chunk } from 'lodash';
const Mock = require('mockjs');

interface HospitalnetMockData extends BaseMock {

}
class HospitalnetMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                "customer_name|+1": [
                    "刘颖",
                    "彭蓉",
                    "李晓梅",
                    "张立功",
                ],
                "goods_name|+1": [
                    ["塞克硝唑胶囊", "0.25g×8粒/板×1板/盒×400盒/件"],
                    ["阿德福韦酯片", "10mg/片×14片/板×1板/盒×180盒/件"],
                    ["小儿复方四维亚铁散", "10克/袋×10袋/盒×180盒/件"],
                    ["复方氯霉素栓", "0.25g×5粒/板×2板/盒×240盒/件"],
                ],
                "other_company|+1": [
                    "湖南省和兴医药有限公司",
                    "湖南春光医药有限责任公司",
                    "安徽振峰药业有限公司",
                    "安徽华泽医药有限公司",
                ],
                "hospital_name|+1": [
                    ["马鞍山市精神康复医院（红十字博爱医院）", "安徽省 / 马鞍山市 / 待定"],
                    ["宿州市立医院", "安徽省 / 宿州市 / 待定"],
                    ["象山县中医院 ", "广西壮族自治区 / 桂林市 / 象山区"],
                    ["瑞安市妇幼保健院", "浙江省 / 温州市 / 瑞安市"],
                ],
                "status|+1": [
                    "已进院",
                    "已批",
                ],
                "update_at|+1": Mock.mock('@date'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
    
    imagesList(num: number): string[] {
        let src: string[] = [];
        for(let i=0; i<num; i++) {
            src.push(Mock.Random.dataImage('2000x2000', `图${i}`));
        }
        return src;
    }

    /**
     * 获取列表
     * @param {pi: number, ps: number} query 
     */
    list(query: {pi: number, ps: number}): any {
        this._allData = this._originData; // 每次查询重新赋值
        let count: number = this._originData.length,
            data: any = chunk(this._allData, query.ps);
        if(!isEmpty(query)) {
            return {
                code: 0,
                count: count,
                data: data[query.pi-1],
                msg: 'success',
            };
        } else {
            return {
                code: 0,
                count: 0,
                data: [],
                msg: 'success',
            }
        }
    }

    /**
     * 查看
     * @param {number} id 
     */
    view(id: number): any {
        let data: any[] = this._originData.filter(v => v.id == id);
        return {
            code: 0,
            count: data.length,
            data: data,
            msg: 'success'
        };
    }

    /**
     * 删除
     * @param {number} id 
     */
    remove(ids: string[]): void {
        ids.forEach(id => {
            remove(this._originData, v => v.id === parseInt(id));
        });
    }
    
    /**
     * 保存
     * @param {number} id 
     * @param {any} item
     */
    save(id: number, item: any): void {
        let o = find(this._originData, f => f.id == id);
        if(o) {
            this._originData.forEach((v, key) => {
                if(v.id == id) {
                    this._originData[key] = item;
                }
            });
        } else {
            this._originData.unshift(item);
        }
        
    }
}

let hospitalnet = new HospitalnetMock();
export const HospitalnetRequest = {
    // 获取数据
    'GET /marketing/hospitalnet': (req: MockRequest) => { 
        return hospitalnet.list(req.queryString);
    },
    // 添加数据列表
    'POST /marketing/hospitalnet/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /marketing/hospitalnet/:id': (req: MockRequest) => {
        return hospitalnet.view(req.params.id);
    },
    // 保存数据
    'POST /marketing/hospitalnet/:id': (req: MockRequest) => {
        hospitalnet.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /marketing/hospitalnet': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            hospitalnet.remove(req.queryString.id);
        }
    },
};