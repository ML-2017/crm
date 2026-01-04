import { Action, createReducer, on } from '@ngrx/store';
import { menu } from '../actions/app.action';

export const initState: any = null;
const menuReducer = createReducer(
    initState,
    on(menu, (state) => {
        return state;
    })
);

export function reducer(state: any | undefined, action: Action) {
    return menuReducer(state, action);
}