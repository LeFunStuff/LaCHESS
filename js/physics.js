// Deterministic, turn-based Checkfall physics.
// Ledges are one-way: they never block chess movement, but catch a falling piece.
// Walls and closed doors are solid. Only the piece just moved falls; stationary
// pieces remain exactly where the puzzle placed them and can act as supports.
const inside=(x,y,size)=>x>=0&&y>=0&&x<size&&y<size;
const has=(items,x,y)=>items.some(t=>t.x===x&&t.y===y);

export function legalMoves(piece,pieces,platforms=[],size=7,walls=[],doors=[],openDoors=[]) {
  const occupied=(x,y)=>pieces.find(p=>p.id!==piece.id&&p.x===x&&p.y===y);
  const solid=(x,y)=>has(walls,x,y)||(doors.some(d=>d.x===x&&d.y===y)&&!openDoors.includes(doors.find(d=>d.x===x&&d.y===y)?.id));
  const blocked=(x,y)=>!inside(x,y,size)||solid(x,y);
  const result=[];
  if(piece.kind==="pawn"){
    const dy=piece.side==="enemy"?1:-1;
    const oneY=piece.y+dy;
    if(!blocked(piece.x,oneY)&&!occupied(piece.x,oneY)){
      result.push([piece.x,oneY]);
      const twoY=piece.y+2*dy;
      if(!piece.hasMoved&&!blocked(piece.x,twoY)&&!occupied(piece.x,twoY))result.push([piece.x,twoY]);
    }
    for(const dx of [-1,1]){
      const x=piece.x+dx,y=piece.y+dy,target=occupied(x,y);
      if(!blocked(x,y)&&target&&target.side!==piece.side)result.push([x,y]);
    }
    return result;
  }
  if(piece.kind==="knight"){
    for(const [dx,dy] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]){
      const x=piece.x+dx,y=piece.y+dy,target=occupied(x,y);
      if(!blocked(x,y)&&(!target||target.side!==piece.side))result.push([x,y]);
    }
    return result;
  }
  const dirs=[];
  if(["rook","queen"].includes(piece.kind))dirs.push([1,0],[-1,0],[0,1],[0,-1]);
  if(["bishop","queen"].includes(piece.kind))dirs.push([1,1],[1,-1],[-1,1],[-1,-1]);
  if(piece.kind==="king")dirs.push([1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]);
  for(const [dx,dy] of dirs){
    let x=piece.x+dx,y=piece.y+dy;
    while(!blocked(x,y)){
      const target=occupied(x,y);
      if(target){if(target.side!==piece.side)result.push([x,y]);break;}
      result.push([x,y]);
      if(piece.kind==="king")break;
      x+=dx;y+=dy;
    }
  }
  return result;
}

export function settleMovedPiece(piece,pieces,platforms=[],size=7,walls=[],doors=[],openDoors=[]) {
  const moved={...piece};
  const solidSupport=(x,y)=>has(walls,x,y)||
    (doors.some(d=>d.x===x&&d.y===y)&&!openDoors.includes(doors.find(d=>d.x===x&&d.y===y)?.id));
  while(moved.y<size-1){
    const below=moved.y+1;
    const supported=has(platforms,moved.x,below)||solidSupport(moved.x,below)||
      pieces.some(p=>p.id!==moved.id&&p.x===moved.x&&p.y===below);
    if(supported)break;
    moved.y++;
  }
  return moved;
}

// Used once at level entry to resolve any intentionally authored initial drops.
// Thereafter gameplay calls settleMovedPiece, never a board-wide gravity pass.
export function settleInitialPieces(input,platforms=[],size=7,walls=[],doors=[],openDoors=[]) {
  const result=input.map(p=>({...p}));
  const bottomUp=result.slice().sort((a,b)=>b.y-a.y);
  for(const piece of bottomUp){
    const moved=settleMovedPiece(piece,result,platforms,size,walls,doors,openDoors);
    const live=result.find(p=>p.id===piece.id);
    live.y=moved.y;
  }
  return result;
}

export function validateLevel(level,size=7,{allowInitialDrop=false}={}) {
  const errors=[],seen=new Set();
  const platforms=level.platforms||[],baseWalls=level.walls||[],doors=level.doors||[],pieces=level.pieces||[];
  const walls=activeWallsForLevel(level,{activeWallGroups:level.initialActiveWallGroups||[]});
  for(const [label,items] of [["platform",platforms],["wall",walls],["door",doors]]){
    const cells=new Set();
    for(const t of items){
      if(!Number.isInteger(t.x)||!Number.isInteger(t.y)||!inside(t.x,t.y,size))errors.push(label+" outside board.");
      const k=t.x+","+t.y;
      if(cells.has(k))errors.push("Duplicate "+label+" at "+k+".");
      cells.add(k);
    }
  }
  for(const w of baseWalls)if(has(platforms,w.x,w.y))errors.push("Wall overlaps platform at "+w.x+","+w.y+".");
  for(const d of doors)if(has(platforms,d.x,d.y))errors.push("Door overlaps platform at "+d.x+","+d.y+".");
  for(const d of doors)if(has(platforms,d.x,d.y))errors.push("Door overlaps platform at "+d.x+","+d.y+".");
  const toggleCells=new Set();
  for(const w of level.toggleWalls||[]){
    if(!Number.isInteger(w.x)||!Number.isInteger(w.y)||!inside(w.x,w.y,size))errors.push("Toggle wall outside board.");
    const k=w.x+","+w.y;
    if(toggleCells.has(k))errors.push("Duplicate toggle wall at "+k+".");
    toggleCells.add(k);
    if(has(baseWalls,w.x,w.y)||has(platforms,w.x,w.y))errors.push("Toggle wall overlaps another solid at "+k+".");
    if(!w.group)errors.push("Toggle wall missing group at "+k+".");
  }
  for(const t of level.triggers||[]){
    if(!Number.isInteger(t.x)||!Number.isInteger(t.y)||!inside(t.x,t.y,size))errors.push("Trigger outside board.");
    if(!(level.toggleWalls||[]).some(w=>w.group===t.group))errors.push("Trigger references missing wall group "+t.group+".");
  }
  for(const p of pieces){
    if(!Number.isInteger(p.x)||!Number.isInteger(p.y)||!inside(p.x,p.y,size))errors.push("Piece "+p.id+" outside board.");
    const key=p.x+","+p.y;
    if(seen.has(key))errors.push("Pieces overlap at "+key+".");
    seen.add(key);
    if(has(walls,p.x,p.y)||has(doors,p.x,p.y))errors.push("Piece "+p.id+" overlaps a solid tile.");
    const supported=p.y===size-1||has(platforms,p.x,p.y+1)||has(walls,p.x,p.y+1)||has(doors,p.x,p.y+1)||pieces.some(q=>q.id!==p.id&&q.x===p.x&&q.y===p.y+1);
    if(!supported&&!allowInitialDrop)errors.push("Piece "+p.id+" starts unsupported (floating).");
  }
  if(pieces.filter(p=>p.kind==="king"&&p.side==="enemy").length!==1)errors.push("Level must contain exactly one enemy king.");
  return errors;
}

export function resolvePuzzleMechanics(level,pieces,state={},movedPiece=null,fromPosition=null) {
  const collectedKeys=[...(state.collectedKeys||[])];
  const toggledSwitches=[...(state.toggledSwitches||[])];
  const activeWallGroups=[...(state.activeWallGroups||level.initialActiveWallGroups||[])];
  // Keys are collected by occupying their square after a fall has resolved.
  for(const key of level.keys||[]){
    if(pieces.some(piece=>piece.x===key.x&&piece.y===key.y)&&!collectedKeys.includes(key.id))collectedKeys.push(key.id);
  }
  if(movedPiece){
    for(const trigger of level.triggers||[]){
      const entered=!fromPosition||(fromPosition.x!==trigger.x||fromPosition.y!==trigger.y);
      if(entered&&trigger.x===movedPiece.x&&trigger.y===movedPiece.y){
        if(activeWallGroups.includes(trigger.group))activeWallGroups.splice(activeWallGroups.indexOf(trigger.group),1);
        else activeWallGroups.push(trigger.group);
      }
    }
    for(const sw of level.switches||[]){
      const entered=!fromPosition||(fromPosition.x!==sw.x||fromPosition.y!==sw.y);
      if(sw.mode==="toggle"&&entered&&sw.x===movedPiece.x&&sw.y===movedPiece.y){
        if(toggledSwitches.includes(sw.id))toggledSwitches.splice(toggledSwitches.indexOf(sw.id),1);
        else toggledSwitches.push(sw.id);
      }
    }
  }
  const heldSwitches=(level.switches||[])
    .filter(sw=>sw.mode!=="toggle"&&pieces.some(piece=>piece.x===sw.x&&piece.y===sw.y))
    .map(sw=>sw.id);
  const activeSwitches=[...new Set([...toggledSwitches,...heldSwitches])];
  const openDoors=(level.doors||[]).filter(door=>{
    const requiredKeys=door.requiresKeys||(door.keyId?[door.keyId]:[]);
    const requiredSwitches=door.requiresSwitches||[];
    return requiredKeys.length+requiredSwitches.length>0 &&
      requiredKeys.every(id=>collectedKeys.includes(id)) &&
      requiredSwitches.every(id=>activeSwitches.includes(id));
  }).map(door=>door.id);
  const crushedPieceIds=(level.toggleWalls||[])
    .filter(wall=>activeWallGroups.includes(wall.group))
    .flatMap(wall=>pieces.filter(piece=>piece.x===wall.x&&piece.y===wall.y).map(piece=>piece.id));
  return {
    collectedKeys,
    toggledSwitches,
    activeWallGroups,
    openDoors,
    crushedPieceIds:[...new Set(crushedPieceIds)],
    promotedPieceId:movedPiece&&movedPiece.kind==="pawn"&&movedPiece.side==="player"&&movedPiece.y===0?movedPiece.id:null
  };
}

export function activeWallsForLevel(level,state={}) {
  const groups=state.activeWallGroups||level.initialActiveWallGroups||[];
  return [...(level.walls||[]),...(level.toggleWalls||[]).filter(wall=>groups.includes(wall.group))];
}
