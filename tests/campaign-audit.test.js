import test from "node:test";
import assert from "node:assert/strict";
import { LEVELS } from "../js/levels.js";
import { legalMoves, settleAllPieces, validateLevel } from "../js/physics.js";

const SIZE=7;
const key=pieces=>pieces.slice().sort((a,b)=>a.id.localeCompare(b.id))
  .map(p=>p.id+":"+p.x+","+p.y).join("|");

function shortestSolution(level,{stateCap=100000,depthCap=30}={}) {
  const platforms=level.platforms||[],walls=level.walls||[];
  const settle=pieces=>settleAllPieces(pieces,platforms,SIZE,walls);
  const start=settle(level.pieces);
  const queue=[{pieces:start,depth:0}],seen=new Set([key(start)]);
  for(let head=0;head<queue.length&&head<stateCap;head++){
    const {pieces,depth}=queue[head];
    if(!pieces.some(p=>p.kind==="king"&&p.side==="enemy"))
      return {depth,visited:head+1};
    if(depth>=depthCap)continue;
    for(const piece of pieces.filter(p=>p.side==="player")){
      for(const [x,y] of legalMoves(piece,pieces,platforms,SIZE,walls)){
        const next=pieces.filter(p=>!(p.x===x&&p.y===y&&p.side!==piece.side))
          .map(p=>({...p}));
        const mover=next.find(p=>p.id===piece.id);
        mover.x=x;mover.y=y;
        const settled=settle(next),state=key(settled);
        if(!seen.has(state)){seen.add(state);queue.push({pieces:settled,depth:depth+1});}
      }
    }
  }
  return null;
}

test("campaign has exactly 60 stages",()=>assert.equal(LEVELS.length,60));

test("all stages have stable, non-overlapping starting positions",()=>{
  for(const [index,level] of LEVELS.entries()){
    const settled=settleAllPieces(level.pieces,level.platforms||[],SIZE,level.walls||[]);
    assert.deepEqual(validateLevel({...level,pieces:settled},SIZE),[],
      "stage "+(index+1)+" ("+level.title+")");
  }
});

test("one-way ledges do not block chess movement",()=>{
  const rook={id:"r",kind:"rook",x:0,y:3,side:"player"};
  assert.deepEqual(legalMoves(rook,[rook],[{x:1,y:3}],SIZE).filter(([x,y])=>y===3),
    [[1,3],[2,3],[3,3],[4,3],[5,3],[6,3]]);
});

test("full blocks stop sliding pieces",()=>{
  const rook={id:"r",kind:"rook",x:0,y:3,side:"player"};
  assert.deepEqual(legalMoves(rook,[rook],[],SIZE,[{x:2,y:3}]).filter(([x,y])=>y===3),
    [[1,3]]);
});

test("capturing a support causes every unsupported piece above it to fall",()=>{
  const pieces=[
    {id:"bottom",kind:"rook",x:2,y:5,side:"enemy"},
    {id:"top",kind:"knight",x:2,y:4,side:"player"}
  ];
  const afterCapture=settleAllPieces(pieces.filter(p=>p.id!=="bottom"),[],SIZE);
  assert.deepEqual(afterCapture.map(p=>p.y),[6]);
});

test("every stage is solvable under the same deterministic rules as gameplay",()=>{
  for(const [index,level] of LEVELS.entries()){
    const solution=shortestSolution(level);
    assert.ok(solution,"stage "+(index+1)+" ("+level.title+") has no solution within search limits");
  }
});
