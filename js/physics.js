// Deterministic Checkfall rules. Coordinates increase downwards.
export function legalMoves(piece, pieces, platforms, size=7) {
  const inside=(x,y)=>x>=0&&y>=0&&x<size&&y<size;
  const platformAt=(x,y)=>platforms.some(p=>p.x===x&&p.y===y);
  const occupied=(x,y)=>pieces.find(p=>p.id!==piece.id&&p.x===x&&p.y===y);
  const blocked=(x,y)=>!inside(x,y)||platformAt(x,y);
  const result=[];
  if(piece.kind==="pawn"){
    const dy=piece.side==="enemy"?1:-1;
    const nx=piece.x,ny=piece.y+dy;
    if(inside(nx,ny)&&!blocked(nx,ny)&&!occupied(nx,ny))result.push([nx,ny]);
    for(const dx of [-1,1]){
      const x=piece.x+dx,y=piece.y+dy,target=occupied(x,y);
      if(inside(x,y)&&!blocked(x,y)&&target&&target.side!==piece.side)result.push([x,y]);
    }
    return result;
  }
  if(piece.kind==="knight"){
    for(const [dx,dy] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]){
      const x=piece.x+dx,y=piece.y+dy,target=occupied(x,y);
      if(inside(x,y)&&!blocked(x,y)&&(!target||target.side!==piece.side))result.push([x,y]);
    }
    return result;
  }
  const dirs=[];
  if(["rook","queen"].includes(piece.kind))dirs.push([1,0],[-1,0],[0,1],[0,-1]);
  if(["bishop","queen"].includes(piece.kind))dirs.push([1,1],[1,-1],[-1,1],[-1,-1]);
  if(piece.kind==="king")dirs.push([1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]);
  for(const [dx,dy] of dirs){
    let x=piece.x+dx,y=piece.y+dy;
    while(inside(x,y)&&!platformAt(x,y)){
      const target=occupied(x,y);
      if(target){if(target.side!==piece.side)result.push([x,y]);break;}
      result.push([x,y]);
      if(piece.kind==="king")break;
      x+=dx;y+=dy;
    }
  }
  return result;
}

// Resolve gravity in each file, from the lowest piece upwards. Pieces never pass
// through one another; a platform or a settled piece is a solid support surface.
export function settleAllPieces(input, platforms, size=7) {
  const settled=input.map(p=>({...p}));
  for(let x=0;x<size;x++){
    const column=settled.filter(p=>p.x===x).sort((a,b)=>b.y-a.y);
    const supports=[];
    for(const piece of column){
      let y=piece.y;
      while(y<size-1){
        const below=y+1;
        if(platforms.some(tile=>tile.x===x&&tile.y===below))break;
        if(supports.some(otherY=>otherY===below))break;
        y++;
      }
      piece.y=y;
      supports.push(y);
    }
  }
  return settled;
}

export function validateLevel(level,size=7){
  const errors=[];
  const seen=new Set();
  for(const p of level.pieces||[]){
    if(!Number.isInteger(p.x)||!Number.isInteger(p.y)||p.x<0||p.y<0||p.x>=size||p.y>=size)errors.push("Piece "+p.id+" is outside the board.");
    const key=p.x+","+p.y;
    if(seen.has(key))errors.push("Pieces overlap at "+key+".");
    seen.add(key);
    if((level.platforms||[]).some(t=>t.x===p.x&&t.y===p.y))errors.push("Piece "+p.id+" overlaps a platform.");
    const supported=p.y===size-1||(level.platforms||[]).some(t=>t.x===p.x&&t.y===p.y+1)||(level.pieces||[]).some(q=>q.id!==p.id&&q.x===p.x&&q.y===p.y+1);
    if(!supported)errors.push("Piece "+p.id+" starts unsupported (floating).");
  }
  const kings=(level.pieces||[]).filter(p=>p.kind==="king"&&p.side==="enemy");
  if(kings.length!==1)errors.push("Level must contain exactly one enemy king.");
  return errors;
}
