import 'zone.js';
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

// 1. Import NgRx Store functions
import {
  provideStore,
  createAction,
  createReducer,
  on,
  Store,
} from '@ngrx/store';
import { Observable } from 'rxjs';

// --- NGRX LOGIC ---

// 2. Define Actions
export const increment = createAction('[Counter] Increment');
export const decrement = createAction('[Counter] Decrement');
export const reset = createAction('[Counter] Reset');

// 3. Define Reducer
export const counterReducer = createReducer(
  0, // Initial State
  on(increment, (state) => state + 1),
  on(decrement, (state) => state - 1),
  on(reset, () => 0)
);

// --- COMPONENT ---

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px; font-family: sans-serif;">
      <h1>NgRx Counter: {{ count$ | async }}</h1>
      
      <button (click)="add()">+ Increment</button>
      <button (click)="subtract()">- Decrement</button>
      <button (click)="clear()">Reset</button>

      <p style="margin-top: 20px; color: #666;">
        State is managed by the NgRx Store.
      </p>
    </div>
  `,
})
export class App {
  // 4. Connect component to the Store
  count$: Observable<number>;

  constructor(private store: Store<{ counter: number }>) {
    this.count$ = store.select('counter');
  }

  add() {
    this.store.dispatch(increment());
  }

  subtract() {
    this.store.dispatch(decrement());
  }

  clear() {
    this.store.dispatch(reset());
  }
}

// 5. Bootstrap with provideStore
bootstrapApplication(App, {
  providers: [provideStore({ counter: counterReducer })],
});
