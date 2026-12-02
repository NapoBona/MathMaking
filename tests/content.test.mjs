import { test } from 'node:test';
import assert from 'node:assert/strict';
import { questions, questionFraction, secondsOff } from '../src/content.ts';

test('fifteen questions cover dice, shapes and fruits with correct counts', () => {
  assert.deepEqual(['dice', 'shapes', 'fruits'].map(kind => questions.filter(q => q.kind === kind).length), [5, 5, 5]);
  assert.deepEqual(questions.map(questionFraction), [[1,6],[3,6],[2,6],[5,6],[0,6],[3,6],[2,6],[3,6],[3,6],[5,6],[2,6],[3,6],[2,6],[3,6],[4,6]]);
});

test('streak reward increases to a one minute cap', () => {
  assert.deepEqual([1, 2, 3, 4, 5].map(secondsOff), [30, 40, 50, 60, 60]);
});
