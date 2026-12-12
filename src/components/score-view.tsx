import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { Score } from '@/lib/game';

export function ScoreView({ score }: { score: Score }) {
 return <Dialog.Root>
  <Dialog.Trigger className="score-view-button" aria-label={`View ${score.name}'s rarities`}>view</Dialog.Trigger>
  <Dialog.Portal>
   <Dialog.Overlay className="score-view-overlay"/>
   <Dialog.Content className="panel score-view-dialog">
    <Dialog.Close className="icon-button close-modal" aria-label="Close rarity view"><X size={18}/></Dialog.Close>
    <span className="eyebrow">QUESTION RARITIES</span>
    <Dialog.Title>{score.name}'s Krillion</Dialog.Title>
    <Dialog.Description>Questions 1–7, from left to right. Each square shows the rarity earned.</Dialog.Description>
    {score.rarities?.length===7?<ol className="score-rarity-squares" aria-label="Question rarities">{score.rarities.map((rarity,i)=><li key={i}>
     <span role="img" aria-label={`Question ${i+1}: ${rarity??'No answer'}`} title={`Question ${i+1}: ${rarity??'No answer'}`} className={`score-rarity-square ${rarity?`rarity-${rarity.toLowerCase()}`:'score-rarity-missed'}`}>{!rarity&&<X size={14} aria-hidden="true"/>}</span>
     <span className="score-question-number">{i+1}</span>
    </li>)}</ol>:<p className="score-view-unavailable">Question rarities are unavailable for this score.</p>}
    <p className="score-view-foot">{score.score.toLocaleString()} / 1,400 points · Point to a square to see its rarity.</p>
   </Dialog.Content>
  </Dialog.Portal>
 </Dialog.Root>;
}