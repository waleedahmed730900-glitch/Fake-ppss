export class UI{
  constructor(){
    this.$=s=>document.querySelector(s);
    this.$("#start-button").addEventListener("click",()=>this.onStart?.());
    this.$("#close-dialogue").addEventListener("click",()=>this.onCloseDialogue?.());
    this.$("#overlay").classList.remove("hidden");
  }
  showGame(){this.$("#overlay").classList.add("hidden");}
  showHint(show){this.$("#interaction-hint").classList.toggle("hidden",!show);}
  updateTimer(t){const m=Math.floor(t/60),s=Math.floor(t%60);this.$("#timer").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;}
  updateCounts(clues,talked){this.$("#clue-count").textContent=`${clues} / 3`;this.$("#talk-count").textContent=`${talked} / 5`;this.$("#clue-progress").style.width=`${Math.min(clues/3*100,100)}%`;}
  openDialogue(data,ask){
    this.$("#dialogue").classList.remove("hidden");this.$("#speaker-name").textContent=data.name;
    this.$("#dialogue-text").textContent=`“${data.truth}”`;
    this.setDialogueActions([{label:"Ask a question",action:ask},{label:"Make an accusation",action:()=>this.showAccusation([])},{label:"Leave",action:()=>this.onCloseDialogue?.()}]);
  }
  setDialogueText(text){this.$("#dialogue-text").textContent=`“${text}”`;}
  setDialogueActions(actions){const el=this.$("#dialogue-actions");el.innerHTML="";actions.forEach(a=>{const b=document.createElement("button");b.className="choice-button";b.textContent=a.label;b.addEventListener("click",a.action);el.append(b);});}
  addClue(title,description){
    const list=this.$("#clue-list");if(list.querySelector(".empty-note"))list.innerHTML="";
    if([...list.children].some(e=>e.dataset.title===title))return;
    const item=document.createElement("div");item.className="clue-item";item.dataset.title=title;
    const b=document.createElement("b"),s=document.createElement("span");b.textContent=title;s.textContent=description;item.append(b,s);list.append(item);
  }
  showAccusation(people){
    this.setDialogueText("Who do you believe is pretending to belong here?");
    const choices=people.length?people:[{id:"maya",name:"Maya Chen"},{id:"leo",name:"Leo Brooks"},{id:"iris",name:"Iris Vale"},{id:"noah",name:"Noah Price"},{id:"silas",name:"Silas Grey"}];
    this.setDialogueActions(choices.map(p=>({label:p.name,action:()=>this.onAccuse?.(p.id)})).concat([{label:"Cancel",action:()=>this.onCloseDialogue?.()}]));
  }
  closeDialogue(){this.$("#dialogue").classList.add("hidden");}
  togglePause(active){if(!active)return;const overlay=this.$("#overlay");if(overlay.classList.contains("hidden")){overlay.classList.remove("hidden");this.$("#overlay-kicker").textContent="PAUSED";this.$("#overlay-title").innerHTML="Take a <em>breath.</em>";this.$("#overlay-copy").textContent="The plaza is waiting. Resume when you're ready.";this.$("#start-button").textContent="RESUME GAME →";}else{overlay.classList.add("hidden");this.$("#overlay-kicker").textContent="A SOCIAL DEDUCTION GAME";this.$("#overlay-title").innerHTML="Everyone has<br><em>something to hide.</em>";this.$("#overlay-copy").textContent="Five people. One fake. Explore the plaza, collect three clues, and expose the impostor before time runs out.";this.$("#start-button").textContent="ENTER THE PLAZA →";}}
  showResult(won,fake,accused,clues){
    this.$("#overlay").classList.remove("hidden");this.$("#overlay-kicker").textContent=won?"CASE CLOSED":"CASE FAILED";
    this.$("#overlay-title").innerHTML=won?"You saw through <em>the act.</em>":"The fake got <em>away.</em>";
    this.$("#overlay-copy").textContent=`${fake} was the fake. ${accused?`You accused ${accused}.`:"Time ran out."} You collected ${clues} clue(s).`;
    this.$("#start-button").textContent="PLAY AGAIN →";
  }
  reset(){
    this.closeDialogue();this.$("#clue-list").innerHTML='<p class="empty-note">No clues yet. Start asking questions.</p>';
    this.updateTimer(120);this.updateCounts(0,0);this.$("#overlay-kicker").textContent="A SOCIAL DEDUCTION GAME";
    this.$("#overlay-title").innerHTML="Everyone has<br><em>something to hide.</em>";
    this.$("#overlay-copy").textContent="Five people. One fake. Explore the plaza, collect three clues, and expose the impostor before time runs out.";
    this.$("#start-button").textContent="ENTER THE PLAZA →";this.$("#overlay").classList.remove("hidden");
  }
}
