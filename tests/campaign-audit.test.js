import test from "node:test";
import assert from "node:assert/strict";
import { LEVELS } from "../js/levels.js";
import { legalMoves, settleAllPieces, validateLevel } from "../js/physics.js";

const SIZE=7;

test("campaign contains 60 stages",()=>{
  assert.equal(LEVELS.length,60);
});

test("all 60 stages have valid, stable starts after gravity resolves",()=>{
  for(const [index,level] of LEVELS.entries()){
    const pieces=settleAllPieces(level.pieces,level.platforms||[],SIZE,level.walls||[]);
    assert.deepEqual(validateLevel({...level,pieces},SIZE),[],
      "stage "+(index+1)+" ("+level.title+")");
  }
});

test("line platforms are pass-through movement surfaces",()=>{
  const rook={id:"r",kind:"rook",x:0,y:3,side:"player"};
  const moves=legalMoves(rook,[rook],[{x:1,y:3}],SIZE);
  assert.ok(moves.some(([x,y])=>x===6&&y===3));
});

test("full blocks are solid walls for sliding movement",()=>{
  const rook={id:"r",kind:"rook",x:0,y:3,side:"player"};
  const moves=legalMoves(rook,[rook],[],SIZE,[{x:2,y:3}]);
  assert.deepEqual(moves.filter(([x,y])=>y===3),[[1,3]]);
});

test("pieces fall when their support is removed",()=>{
  const falling={id:"top",kind:"knight",x:2,y:4,side:"player"};
  const [settled]=settleAllPieces([falling],[],SIZE);
  assert.equal(settled.y,6);
});
