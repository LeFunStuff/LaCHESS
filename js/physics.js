// Checkfall deterministic rules. Coordinates increase downwards.
// A platform is a one-way horizontal ledge at the TOP of its row:
// pieces may move through its row, but gravity stops above it.
// A wall is a full solid board cell: movement cannot enter it and it supports pieces.
const inside=(x,y,size)=>x>=0&&y>=0&&x<size&&y<size;
const has=(items,x,y)=>items.some(t=>t.x===x&&t.y===y);
export function legalMoves(piece,pieces,platforms=[],size=7,walls=[]) {
  const occupied=(x,y)=>pieces.find(p=>p.id!==piece.id&&p.x===x&&p.y===y);
  const blocked=(x,y)=>!inside(x,y,size)||has(walls,x,y);
  const result=[];
  if(piece.kind==="pawn"){
    const dy=piece.side==="enemy"?1:-1;
    const nx=piece.x,ny=piece.y+dy;
    if(!blocked(nx,ny)&&!occupied(nx,ny))result.push([nx,ny]);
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

// Settle every column bottom-up. Platforms and walls are supports; walls also
// occupy their cells. Pieces stack without overlap and never pass through one another.
export function settleAllPieces(input,platforms=[],size=7,walls=[]) {
  const settled=input.map(p=>({...p}));
  for(let x=0;x<size;x++){
    const column=settled.filter(p=>p.x===x).sort((a,b)=>b.y-a.y);
    const supports=[];
    for(const piece of column){
      let y=piece.y;
      while(y<size-1){
        const below=y+1;
        if(has(platforms,x,below)||has(walls,x,below)||supports.includes(below))break;
        y++;
      }
      piece.y=y;
      supports.push(y);
    }
  }
  return settled;
}

export function validateLevel(level,size=7) {
  const errors=[],seen=new Set();
  const platforms=level.platforms||[],walls=level.walls||[],pieces=level.pieces||[];
  for(const [label,items] of [["platform",platforms],["wall",walls]]){
    const cells=new Set();
    for(const t of items){
      if(!Number.isInteger(t.x)||!Number.isInteger(t.y)||!inside(t.x,t.y,size))errors.push(label+" outside board.");
      const k=t.x+","+t.y;
      if(cells.has(k))errors.push("Duplicate "+label+" at "+k+".");
      cells.add(k);
    }
  }
  for(const w of walls)if(has(platforms,w.x,w.y))errors.push("Wall overlaps platform at "+w.x+","+w.y+".");
  for(const p of pieces){
    if(!Number.isInteger(p.x)||!Number.isInteger(p.y)||!inside(p.x,p.y,size))errors.push("Piece "+p.id+" outside board.");
    const key=p.x+","+p.y;
    if(seen.has(key))errors.push("Pieces overlap at "+key+".");
    seen.add(key);
    if(has(walls,p.x,p.y))errors.push("Piece "+p.id+" overlaps a wall.");
    const supported=p.y===size-1||has(platforms,p.x,p.y+1)||has(walls,p.x,p.y+1)||pieces.some(q=>q.id!==p.id&&q.x===p.x&&q.y===p.y+1);
    if(!supported)errors.push("Piece "+p.id+" starts unsupported (floating).");
  }
  if(pieces.filter(p=>p.kind==="king"&&p.side==="enemy").length!==1)errors.push("Level must contain exactly one enemy king.");
  return errors;
}
