import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Builder } from '@/components/builder';
import { currentAndUpcomingQuizzes, emptyQuestions, hasAcceptedAnswer, prepareQuestions, type Quiz } from '@/lib/game';

afterEach(cleanup);
function quizWithOneAnswer(): Quiz {
 const questions=emptyQuestions().map((q,i)=>({...q,prompt:`Question ${i+1}`,answers:{...q.answers,Rare:[' flower ', '']}}));
 return {id:'test',title:'One answer',author:'Tester',plays:0,created_at:'2026-12-01T00:00:00Z',questions};
}
describe('Optional rarity answers',()=>{
 it('accepts a single rarity and discards blank answer slots',()=>{
  const questions=prepareQuestions(quizWithOneAnswer().questions!);
  expect(questions.every(hasAcceptedAnswer)).toBe(true);
  expect(questions[0]?.answers.Rare).toEqual(['flower']);
  expect(questions[0]?.answers.Common).toEqual([]);
 });
 it('rejects questions with no accepted answers',()=>{
  expect(emptyQuestions().some(hasAcceptedAnswer)).toBe(false);
 });
 it.each([false,true])('publishes with only one answered rarity (official=%s)',async official=>{
  const onSave=vi.fn().mockResolvedValue(undefined);
  render(<Builder quiz={quizWithOneAnswer()} official={official} onSave={onSave} busy={false}/>);
  fireEvent.click(screen.getByRole('button',{name:'Question 7'}));
  fireEvent.click(screen.getByRole('button',{name:official?'Schedule daily':'Publish Krillion'}));
  expect(onSave).toHaveBeenCalledWith(expect.objectContaining({questions:prepareQuestions(quizWithOneAnswer().questions!)}));
 });
 it('prevents publishing when one question has no answer',()=>{
  const onSave=vi.fn();const quiz=quizWithOneAnswer();quiz.questions![0]=emptyQuestions()[0]!;
  quiz.questions![0]!.prompt='Empty answers';
  render(<Builder quiz={quiz} onSave={onSave} busy={false}/>);
  fireEvent.click(screen.getByRole('button',{name:'Question 7'}));
  fireEvent.click(screen.getByRole('button',{name:'Publish Krillion'}));
  expect(onSave).not.toHaveBeenCalled();
  expect(screen.getByRole('alert')).toHaveTextContent('at least one accepted answer');
 });
 it('keeps blank editable inputs when reopening empty rarity arrays',()=>{
  const quiz=quizWithOneAnswer();quiz.questions=prepareQuestions(quiz.questions!);
  render(<Builder quiz={quiz} onSave={vi.fn()} busy={false}/>);
  expect(screen.getByLabelText('Common answer 1')).toHaveValue('');
 });
});
describe('Mod dashboard editions',()=>{
 const base=quizWithOneAnswer();
 const quizzes=[{...base,id:'finished',release_at:'2026-12-10T00:00:00Z'},{...base,id:'current',release_at:'2026-12-11T00:00:00Z'},{...base,id:'upcoming',release_at:'2026-12-13T00:00:00Z'}];
 it('shows current and unpublished editions, not finished ones',()=>{
  expect(currentAndUpcomingQuizzes(quizzes,'current',Date.parse('2026-12-12T00:00:00Z')).map(q=>q.id)).toEqual(['current','upcoming']);
 });
 it('removes the previous edition when a new one becomes current',()=>{
  expect(currentAndUpcomingQuizzes(quizzes,'upcoming',Date.parse('2026-12-13T00:00:00Z')).map(q=>q.id)).toEqual(['upcoming']);
 });
});