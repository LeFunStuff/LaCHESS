import test from "node:test";
import assert from "node:assert/strict";
import { LEVELS } from "../js/levels.js";
import { legalMoves, settleAllPieces, validateLevel } from "../js/physics.js";

function solve(level,maxDepth=6){
  const key=pieces=>pieces.map(p=>p.id+":"+p.x+","+p.y).sort().join("|");
  const queue=[{pieces:level.pieces.map(p=>({...p})),path:[]}];
  const seen=new Set([key(queue[0].pieces)]);
  for(let head=0;head<queue.length;head++){
    const state=queue[head];
    if(!state.pieces.some(p=>p.side==="enemy"&&p.kind==="king"))return state.path;
    if(state.path.length>=maxDepth)continue;
    for(const piece of state.pieces.filter(p=>p.side==="player")){
      for(const [x,y] of legalMoves(piece,state.pieces,level.platforms,7)){
        let next=state.pieces
          .filter(p=>!(p.x===x&&p.y===y&&p.side!==piece.side))
          .map(p=>({...p}));
        const mover=next.find(p=>p.id===piece.id);
        mover.x=x;mover.y=y;
        next=settleAllPieces(next,level.platforms,7);
        const stateKey=key(next);
        if(seen.has(stateKey))continue;
        seen.add(stateKey);
        queue.push({pieces:next,path:[...state.path,{id:piece.id,x,y}]});
      }
    }
  }
  return null;
}

test("the first 20 stages have grounded, non-overlapping starting positions",()=>{
  assert.equal(LEVELS.length,60);
  for(const [index,level] of LEVELS.slice(0,20).entries()){
    assert.deepEqual(validateLevel(level),[], "Stage "+(index+1)+": "+level.title);
  }
});

test("the first 20 stages are actually solvable under the live movement and gravity rules",()=>{
  for(const [index,level] of LEVELS.slice(0,20).entries()){
    const solution=solve(level,6);
    assert.ok(solution, "Stage "+(index+1)+" has no solution: "+level.title);
    assert.ok(solution.length<=6, "Stage "+(index+1)+" exceeds the intended opening difficulty.");
  }
});

test("the second half of the opening campaign has a meaningful multi-move ramp",()=>{
  const solutions=LEVELS.slice(10,20).map(level=>solve(level,6));
  assert.ok(solutions.every(solution=>solution.length>=2), "A stage is a one-move giveaway.");
  assert.ok(solutions.filter(solution=>solution.length>=3).length>=8, "At least eight of stages 11–20 should require three or more moves.");
});

test("gravity is stable after one complete settling pass",()=>{
  for(const level of LEVELS.slice(0,20)){
    const settled=settleAllPieces(level.pieces,level.platforms,7);
    assert.deepEqual(settleAllPieces(settled,level.platforms,7),settled,level.title);
    assert.equal(new Set(settled.map(p=>p.x+","+p.y)).size,settled.length,level.title+" overlaps after settling");
  }
});
