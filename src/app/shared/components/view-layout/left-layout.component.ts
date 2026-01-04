import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
    selector: 'fs-left-layout',
    template: `<ng-content></ng-content>`,
    styles: [],
    host: {
        '[class.left-layout]': 'true',
    },
})

export class LeftLayoutComponent implements OnInit, OnDestroy {
    constructor() {}

    ngOnInit(): void {}

    ngOnDestroy(): void {}
}