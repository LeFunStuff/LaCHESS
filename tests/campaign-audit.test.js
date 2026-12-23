import test from "node:test";
import assert from "node:assert/strict";
import { LEVELS } from "../js/levels.js";
import { legalMoves, settleInitialPieces, settleMovedPiece, validateLevel } from "../js/physics.js";
const SIZE=7;
test("campaign has 60 authored stages",()=>assert.equal(LEVELS.length,60));
test("every stage enters play with supported, non-overlapping pieces",()=>{
  for(const [i,level] of LEVELS.entries()){
    const pieces=settleInitialPieces(level.pieces,level.platforms||[],SIZE,level.walls||[],level.doors||[],[]);
    assert.deepEqual(validateLevel({...level,pieces},SIZE),[],"stage "+(i+1)+" "+level.title);
  }
});
test("line platforms catch falling pieces but never block chess movement",()=>{
  const rook={id:"r",kind:"rook",x:0,y:3,side:"player"};
  assert.ok(legalMoves(rook,[rook],[{x:1,y:3}],SIZE).some(([x,y])=>x===6&&y===3));
  const landed=settleMovedPiece({...rook,y:4},[],[{x:0,y:6}],SIZE);
  assert.equal(landed.y,5);
});
test("full blocks stop sliders but knights jump over them",()=>{
  const rook={id:"r",kind:"rook",x:0,y:3,side:"player"};
  assert.deepEqual(legalMoves(rook,[rook],[],SIZE,[{x:2,y:3}]).filter(([x,y])=>y===3),[[1,3]]);
  const knight={id:"n",kind:"knight",x:0,y:3,side:"player"};
  assert.ok(legalMoves(knight,[knight],[],SIZE,[{x:1,y:3}]).some(([x,y])=>x===2&&y===4));
});
test("only the moved piece falls; stationary pieces stay put",()=>{
  const top={id:"top",kind:"knight",x:2,y:3,side:"player"};
  const base={id:"base",kind:"rook",x:2,y:4,side:"player"};
  const moved=settleMovedPiece({...base,x:3},[top],[],SIZE);
  assert.equal(moved.y,6);
  assert.equal(top.y,3);
});
test("pawns have a two-square first move only",()=>{
  const pawn={id:"p",kind:"pawn",x:2,y:5,side:"player"};
  assert.ok(legalMoves(pawn,[pawn],[],SIZE).some(([x,y])=>x===2&&y===3));
  const moved={...pawn,hasMoved:true};
  assert.ok(!legalMoves(moved,[moved],[],SIZE).some(([x,y])=>x===2&&y===3));
});
