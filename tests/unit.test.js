import test from 'node:test';
import assert from 'node:assert/strict';
import {temperature} from '../projects/weather/temperature.js';
import {paise,total} from '../projects/expenses/money.js';

for (const [c,f] of [[0,32],[-40,-40],[26,79],[100,212]]) {
  test('Convert ' + c, () => assert.equal(temperature(c,'°F'),f));
}
test('Celsius unchanged', () => assert.equal(temperature(26,'°C'),26));
for (const [input,value] of [['12',1200],['2.5',250],['0.01',1],['-1',0],['1.009',0],['1e3',0],['',0]]) {
  test('Parse ' + input, () => assert.equal(paise(input),value));
}
test('Add in integer units', () => assert.equal(total([{amount:10},{amount:20}]),30));
test('Empty selection', () => assert.equal(total([]),0));
