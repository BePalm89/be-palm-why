import { describe, it, expect } from "vitest";
import { pathProgress } from "./path-progress";

describe("pathProgress", () => {
  it.each([
    { totalSteps: 10, steps: [], expected: { done: 0, percent: 0 } },
    {
      totalSteps: 10,
      steps: [{ step: 1, is_done: true }],
      expected: { done: 1, percent: 10 },
    },
    {
      totalSteps: 10,
      steps: [
        { step: 1, is_done: true },
        { step: 2, is_done: true },
        { step: 2, is_done: false },
      ],
      expected: { done: 2, percent: 20 },
    },
    {
      totalSteps: 10,
      steps: [
        { step: 1, is_done: true },
        { step: null, is_done: true },
        { step: 2, is_done: true },
      ],
      expected: { done: 2, percent: 20 },
    },
    {
      totalSteps: 2,
      steps: [
        { step: 1, is_done: true },
        { step: 2, is_done: true },
        { step: 3, is_done: true },
      ],
      expected: { done: 3, percent: null },
    },
    {
      totalSteps: 14,
      steps: [{ step: 1, is_done: true }],
      expected: { done: 1, percent: 7 },
    },
    {
      totalSteps: 14,
      steps: [
        { step: 1, is_done: true },
        { step: 2, is_done: true },
        { step: 3, is_done: true },
        { step: 4, is_done: true },
        { step: 5, is_done: true },
      ],
      expected: { done: 5, percent: 35 },
    },
    {
      totalSteps: 10,
      steps: [
        { step: 1, is_done: false },
        { step: 2, is_done: false },
        { step: 3, is_done: false },
      ],
      expected: { done: 0, percent: 0 },
    },
    {
      totalSteps: 10,
      steps: [
        { step: 1, is_done: true },
        { step: 2, is_done: false },
      ],
      expected: { done: 1, percent: 10 },
    },
    {
      totalSteps: 10,
      steps: [
        { step: 2, is_done: false },
        { step: 2, is_done: true },
        { step: 1, is_done: true },
      ],
      expected: { done: 2, percent: 20 },
    },
    {
      totalSteps: 10,
      steps: [
        { step: 2, is_done: true },
        { step: 2, is_done: true },
      ],
      expected: { done: 1, percent: 10 },
    },
  ])(
    "returns $expected when total step is $totalSteps and steps is $steps",
    ({ totalSteps, steps, expected }) => {
      expect(pathProgress(totalSteps, steps)).toEqual(expected);
    },
  );
});
