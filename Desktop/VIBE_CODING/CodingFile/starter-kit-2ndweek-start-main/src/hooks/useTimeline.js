import { create } from 'zustand';

/**
 * useTimeline 훅
 *
 * 전역 타임라인 상태를 관리하는 Zustand 스토어.
 * 타임라인 값(0-1)을 저장하고 업데이트하는 기능을 제공한다.
 *
 * 동작 방식:
 * 1. timeline 값을 전역 상태로 관리 (초기값: 0)
 * 2. setTimeline 함수로 값 업데이트
 * 3. 여러 컴포넌트에서 동일한 타임라인 값 공유
 *
 * State:
 * @property {number} timeline - 타임라인 값 (0~1, 기본값: 0)
 * @property {function} setTimeline - 타임라인 값 업데이트 함수
 *
 * Example usage:
 * const { timeline, setTimeline } = useTimeline();
 *
 * // 타임라인 값 읽기
 * console.log(timeline); // 0~1
 *
 * // 타임라인 값 변경
 * setTimeline(0.5);
 */
export const useTimeline = create((set) => ({
  timeline: 0,
  setTimeline: (value) => set({ timeline: value }),
}));
