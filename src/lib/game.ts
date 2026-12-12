import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';
export const rarities = ['Common','Unusual','Rare','Epic','Legendary','Mythic','Ultra','Super','Eternal'] as const;
export type Rarity = typeof rarities[number];
export const points = [5,15,30,50,75,100,125,150,200];
export interface Question { prompt: string; answers: Record<Rarity,string[]> }
export interface Quiz { id: string; title: string; author: string; plays: number; created_at: string; release_at?: string; questions?: Question[] }
export interface Theme { id: string; name: string; path: string }
export interface Score { name: string; score: number; created_at: string; rarities?: (Rarity|null)[]|null }
export interface Snapshot { daily: Quiz|null; community: Quiz[]; themes: Theme[]; scores: Score[]; next_release: string|null }
export interface Result { prompt: string; answer: string; rarity: Rarity|null; points: number }
export interface Run { id: string; index: number; prompt: string; started: string; results: Result[]; locked: boolean; done: boolean; invalid?: boolean }
export async function rpc<T>(action: string,payload: Record<string,unknown> = {}): Promise<T> { const {data,error} = await supabase.rpc('kr_game',{action,payload:payload as Json}); if(error) throw new Error(error.message); return data as T; }
export const snapshotOptions = queryOptions({queryKey:['game'],queryFn:()=>rpc<Snapshot>('snapshot'),refetchInterval:15000});
export function totalScore(results: Result[]) { return results.reduce((sum,r)=>sum+r.points,0); }
export function normalizeAnswer(answer: string) { return answer.trim().toLowerCase(); }
export function emptyQuestions(): Question[] { return Array.from({length:7},()=>({prompt:'',answers:Object.fromEntries(rarities.map(r=>[r,['']])) as Record<Rarity,string[]>})); }
export function nextMidnight() { const date = new Date(); date.setUTCDate(date.getUTCDate()+1); date.setUTCHours(0,0,0,0); return date.toISOString().slice(0,16); }
export function browserToken(key: string) { let value=localStorage.getItem(key); if(!value){value=crypto.randomUUID();localStorage.setItem(key,value);} return value; }

export function prepareQuestions(questions: Question[]): Question[] {
 return questions.map(q=>({...q,answers:Object.fromEntries(rarities.map(r=>[r,(q.answers[r]??[]).map(a=>a.trim()).filter(Boolean)])) as Record<Rarity,string[]>}));
}
export function hasAcceptedAnswer(question: Question) {
 return rarities.some(r=>question.answers[r]?.some(a=>a.trim()));
}
export function currentAndUpcomingQuizzes(quizzes: Quiz[], currentId: string|null, now: number): Quiz[] {
 return quizzes.filter(q=>q.id===currentId||new Date(q.release_at??q.created_at).getTime()>now);
}
