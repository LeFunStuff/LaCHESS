import test from "node:test";
import assert from "node:assert/strict";
import { legalMoves, settleAllPieces, validateLevel } from "../js/physics.js";

test("a rook cannot slide through a piece or platform",()=>{
 const rook={id:"r",kind:"rook",side:"player",x:0,y:3};
 const pieces=[rook,{id:"p",kind:"pawn",side:"player",x:0,y:1}];
 const moves=legalMoves(rook,pieces,[{x:0,y:2}],7);
 assert.ok(!moves.some(([x,y])=>x===0&&y<3), "the platform and blocker must stop upward rook movement");
});

test("a knight jumps over occupied squares",()=>{
 const knight={id:"n",kind:"knight",side:"player",x:1,y:5};
 const pieces=[knight,{id:"b",kind:"bishop",side:"player",x:2,y:5}];
 assert.ok(legalMoves(knight,pieces,[],7).some(([x,y])=>x===3&&y===4));
});

test("capturing a support makes the piece above it fall onto the next surface",()=>{
 const pieces=[
  {id:"top",kind:"knight",side:"player",x:2,y:2},
  {id:"support",kind:"pawn",side:"enemy",x:2,y:3}
 ];
 const afterCapture=pieces.filter(piece=>piece.id!=="support");
 const settled=settleAllPieces(afterCapture,[{x:2,y:5}],7);
 assert.equal(settled.find(piece=>piece.id==="top").y,4);
});

test("platforms catch pieces and preserve vertical order",()=>{
 const pieces=[
  {id:"top",kind:"knight",side:"player",x:3,y:1},
  {id:"bottom",kind:"rook",side:"player",x:3,y:3}
 ];
 const settled=settleAllPieces(pieces,[{x:3,y:5}],7);
 assert.equal(settled.find(p=>p.id==="bottom").y,4);
 assert.equal(settled.find(p=>p.id==="top").y,3);
});

test("gravity resolution never overlaps pieces and is stable",()=>{
 const pieces=[
  {id:"a",kind:"rook",side:"player",x:0,y:0},
  {id:"b",kind:"bishop",side:"player",x:0,y:2},
  {id:"c",kind:"knight",side:"player",x:0,y:4}
 ];
 const once=settleAllPieces(pieces,[],7);
 const twice=settleAllPieces(once,[],7);
 assert.deepEqual(twice,once);
 assert.equal(new Set(once.map(p=>p.x+","+p.y)).size,once.length);
});

test("level validator reports floating pieces and accepts supported pieces",()=>{
 const invalid={pieces:[{id:"r",kind:"rook",side:"player",x:0,y:2},{id:"k",kind:"king",side:"enemy",x:6,y:6}],platforms:[]};
 assert.ok(validateLevel(invalid).some(error=>error.includes("unsupported")));
 const valid={pieces:[{id:"r",kind:"rook",side:"player",x:0,y:5},{id:"k",kind:"king",side:"enemy",x:6,y:5}],platforms:[{x:0,y:6},{x:6,y:6}]};
 assert.deepEqual(validateLevel(valid),[]);
});
