import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FlowService } from '../../../service/flow.service';
import { deepGet } from '../../../utils/utils-function';
import { NzModalRef } from 'ng-zorro-antd';
import { SettingsService } from '@delon/theme';
import { Flows } from '../../../interface/component/approve-flow.interface';

@Component({
    selector: 'approve-flow-wrap',
    templateUrl: './approve-flow-wrap.component.html',
})
export class ApproveFlowWarpComponent implements OnInit {
    /** 模型数据 */
    @Input() data: any;
    /** 审批流类型ID */
    @Input() flowId: number;
    /** 操作监听 */
    @Output() onChange = new EventEmitter<{type: 'start'|'retract'|'check'}>();
    /** 是否加载中 */
    isLoading: boolean = true;
    /** 审批流数据 */
    flowData: Flows;

    constructor(
        private modal: NzModalRef,
        public settingService: SettingsService,
        private _flowService: FlowService) {}

    ngOnInit(): void {
        /** 审批流->如果有审批数据才请求: status 0/1/2  未发起/审批中/办理完 */
        if (deepGet(this.data, '_flow.status') != 0 && deepGet(this.data, '_flow.record_id') != null) {
            this._flowService.flowCheckData({flow_id: this.flowId, model_id: deepGet(this.data, 'id')}).subscribe((res) => {
                if (res.code === 0) {
                    this.flowData = Object.assign(res.data, {billData: this.data});
                }
            });
        } else {
            this.isLoading = false;
        }
    }

    /** 发起审批流 */
    startFlow(): void {
        this._flowService.startFlow({flow_id: this.flowId, model_id: deepGet(this.data, 'id')}).subscribe((res) => {
            if (res.code === 0) {
                this.modal.close(true);
                this.onChange.emit({type: 'start'});
            }
        });
    }

    /** 撤回回调 */
    onRetract(): void {
        this.modal.close(true);
        this.onChange.emit({type: 'retract'});
    }

    /** 审批完成回调 */
    flowCheck(): void {
        this.modal.close(true);
        this.onChange.emit({type: 'check'});
    }

    /** 关闭模态框回调 */
    close() {
        this.modal.destroy();
    }
}
