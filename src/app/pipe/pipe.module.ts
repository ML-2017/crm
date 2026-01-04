import { NgModule } from '@angular/core';
import { ParsefloatPipe, ParseIntPipe, EmptyPipe, FormatCashPipe, HtmlPipe, ChinesNumPipe } from './index';
const pipes = [
    ParsefloatPipe,
    ParseIntPipe,
    EmptyPipe,
    FormatCashPipe,
    HtmlPipe,
    ChinesNumPipe
];

@NgModule({
    imports: [],
    declarations: [
        ...pipes,
    ],
    exports: [
        ...pipes,
    ],
})
export class PipeModule {
    static forRoot() {
        return {
            ngModule: PipeModule,
            providers: [],
        };
     }
};
