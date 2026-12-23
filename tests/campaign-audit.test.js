import test from "node:test";
import assert from "node:assert/strict";
import { LEVELS } from "../js/levels.js";
import {
  legalMoves, settleInitialPieces, settleMovedPiece, validateLevel,
  resolvePuzzleMechanics, activeWallsForLevel
} from "../js/physics.js";

const SIZE=7;
const initialPieces=level=>settleInitialPieces(
  level.pieces,level.platforms||[],SIZE,activeWallsForLevel(level,{activeWallGroups:level.initialActiveWallGroups||[]}),level.doors||[],[]
);

function stateKey(pieces,state){
  return pieces.slice().sort((a,b)=>a.id.localeCompare(b.id))
    .map(p=>p.id+":"+p.kind+":"+p.x+","+p.y+":"+(p.hasMoved?1:0)).join("|")+
    "#"+state.collectedKeys.slice().sort().join(",")+
    "#"+state.toggledSwitches.slice().sort().join(",")+
    "#"+(state.activeWallGroups||[]).slice().sort().join(",");
}

function shortestSolution(level,{stateCap=60000,depthCap=16}={}){
  const platforms=level.platforms||[],doors=level.doors||[];
  const start=initialPieces(level);
  const initialState={collectedKeys:[],toggledSwitches:[],activeWallGroups:[...(level.initialActiveWallGroups||[])],openDoors:[]};
  const queue=[{pieces:start,state:initialState,depth:0}];
  const seen=new Set([stateKey(start,initialState)]);
  for(let head=0;head<queue.length&&head<stateCap;head++){
    const current=queue[head];
    if(!current.pieces.some(p=>p.kind==="king"&&p.side==="enemy"))
      return {depth:current.depth,visited:head+1};
    if(current.depth>=depthCap)continue;
    for(const piece of current.pieces.filter(p=>p.side==="player")){
      const walls=activeWallsForLevel(level,current.state);
      for(const [x,y] of legalMoves(piece,current.pieces,platforms,SIZE,walls,doors,current.state.openDoors)){
        const next=current.pieces
          .filter(p=>!(p.x===x&&p.y===y&&p.side!==piece.side))
          .map(p=>({...p}));
        const mover=next.find(p=>p.id===piece.id);
        const from={x:mover.x,y:mover.y};
        mover.x=x;mover.y=y;mover.hasMoved=true;
        Object.assign(mover,settleMovedPiece(
          mover,next.filter(p=>p.id!==mover.id),platforms,SIZE,walls,doors,current.state.openDoors
        ));
        const state=resolvePuzzleMechanics(level,next,current.state,mover,from);
        if(state.crushedPieceIds.length){
          for(let i=next.length-1;i>=0;i--)if(state.crushedPieceIds.includes(next[i].id))next.splice(i,1);
        }
        const promotionChoices=state.promotedPieceId
          ? (level.promotionChoices||["queen","rook","bishop","knight"])
          : [null];
        for(const choice of promotionChoices){
          const branch=next.map(p=>({...p}));
          if(choice)branch.find(p=>p.id===mover.id).kind=choice;
          const key=stateKey(branch,state);
          if(!seen.has(key)){
            seen.add(key);
            queue.push({pieces:branch,state:{
              collectedKeys:[...state.collectedKeys],
              toggledSwitches:[...state.toggledSwitches],
              activeWallGroups:[...(state.activeWallGroups||[])],
              openDoors:[...state.openDoors]
            },depth:current.depth+1});
          }
        }
      }
    }
  }
  return null;
}

function playCertificate(level,moves){
  const platforms=level.platforms||[],doors=level.doors||[];
  let pieces=initialPieces(level);
  let state={collectedKeys:[],toggledSwitches:[],activeWallGroups:[...(level.initialActiveWallGroups||[])],openDoors:[]};
  for(const [index,move] of moves.entries()){
    const piece=pieces.find(p=>p.id===move.id);
    assert.ok(piece,"missing certificate piece "+move.id+" at move "+(index+1));
    const walls=activeWallsForLevel(level,state);
    const legal=legalMoves(piece,pieces,platforms,SIZE,walls,doors,state.openDoors);
    assert.ok(legal.some(([x,y])=>x===move.to[0]&&y===move.to[1]),
      "illegal certificate move "+(index+1)+" for "+move.id);
    const from={x:piece.x,y:piece.y};
    pieces=pieces.filter(p=>!(p.x===move.to[0]&&p.y===move.to[1]&&p.side!==piece.side));
    const mover=pieces.find(p=>p.id===move.id);
    mover.x=move.to[0];mover.y=move.to[1];mover.hasMoved=true;
    Object.assign(mover,settleMovedPiece(
      mover,pieces.filter(p=>p.id!==mover.id),platforms,SIZE,walls,doors,state.openDoors
    ));
    state=resolvePuzzleMechanics(level,pieces,state,mover,from);
    if(state.crushedPieceIds.length)pieces=pieces.filter(p=>!state.crushedPieceIds.includes(p.id));
  }
  return pieces;
}

test("campaign contains exactly 60 stages",()=>assert.equal(LEVELS.length,60));

test("all 60 stages spawn with stable, non-overlapping pieces",()=>{
  for(const [index,level] of LEVELS.entries()){
    assert.deepEqual(validateLevel(level,SIZE),[],
      "authored stage "+(index+1)+" ("+level.title+") must not spawn floating");
    const pieces=initialPieces(level);
    assert.deepEqual(validateLevel({...level,pieces},SIZE),[],
      "settled stage "+(index+1)+" ("+level.title+")");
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

test("only the moved piece falls; stationary pieces stay fixed",()=>{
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

test("keys and multiple switch requirements jointly open gates",()=>{
  const level={
    keys:[{id:"k",x:1,y:1}],
    switches:[{id:"s1",x:2,y:2,mode:"hold"},{id:"s2",x:4,y:2,mode:"toggle"}],
    doors:[{id:"gate",requiresKeys:["k"],requiresSwitches:["s1","s2"]}]
  };
  const pieces=[
    {id:"holder",kind:"rook",x:2,y:2,side:"player"},
    {id:"runner",kind:"knight",x:0,y:1,side:"player"}
  ];
  let state=resolvePuzzleMechanics(level,pieces,{},null);
  assert.deepEqual(state.openDoors,[]);
  const runner=pieces.find(p=>p.id==="runner");
  runner.x=1;runner.y=1;
  state=resolvePuzzleMechanics(level,pieces,state,runner,{x:0,y:1});
  assert.deepEqual(state.collectedKeys,["k"]);
  assert.deepEqual(state.openDoors,[]);
  runner.x=4;runner.y=2;
  state=resolvePuzzleMechanics(level,pieces,state,runner,{x:1,y:1});
  assert.deepEqual(state.openDoors,["gate"]);
});


test("purple triggers toggle full wall cells and crush pieces caught inside",()=>{
  const level={
    toggleWalls:[{id:"purple",x:3,y:5,group:"purple"}],
    triggers:[{id:"switch",x:1,y:2,group:"purple"}]
  };
  const pieces=[
    {id:"runner",kind:"knight",x:1,y:2,side:"player"},
    {id:"caught",kind:"rook",x:3,y:5,side:"enemy"}
  ];
  const state=resolvePuzzleMechanics(level,pieces,{},pieces[0],{x:0,y:4});
  assert.deepEqual(state.activeWallGroups,["purple"]);
  assert.deepEqual(state.crushedPieceIds,["caught"]);
  assert.deepEqual(activeWallsForLevel(level,state),[{id:"purple",x:3,y:5,group:"purple"}]);
});

test("a pawn reaching the far rank requests player-selected promotion",()=>{
  const state=resolvePuzzleMechanics({keys:[],switches:[],doors:[]},[],
    {},{id:"p",kind:"pawn",side:"player",x:6,y:0});
  assert.equal(state.promotedPieceId,"p");
});

test("levels 1–50 have no sub-four-move shortcuts and are actually solvable",()=>{
  for(const [index,level] of LEVELS.slice(0,50).entries()){
    const result=shortestSolution(level);
    assert.ok(result,"stage "+(index+1)+" ("+level.title+") has no verified solution");
    assert.ok(result.depth>=4,
      "stage "+(index+1)+" ("+level.title+") has a too-short "+result.depth+"-move solution");
  }
});


test("both master-circuit orientations have a shortest seven-move solution",()=>{
  for(const index of [50,51]){
    const result=shortestSolution(LEVELS[index],{stateCap:250000,depthCap:8});
    assert.ok(result,"master circuit orientation "+(index+1)+" has no solution");
    assert.equal(result.depth,7,"master circuit orientation "+(index+1)+" has an unintended shortcut");
  }
});

test("the final master-circuit layouts have a verified seven-move solution",()=>{
  const left=[
    {id:"knight-a",to:[0,3]},
    {id:"knight-b",to:[1,3]},
    {id:"key-runner",to:[1,2]},
    {id:"key-runner",to:[2,0]},
    {id:"knight-d",to:[5,2]},
    {id:"bishop",to:[6,4]},
    {id:"hero",to:[6,5]}
  ];
  const right=[
    {id:"knight-a",to:[6,3]},
    {id:"knight-b",to:[5,3]},
    {id:"key-runner",to:[5,2]},
    {id:"key-runner",to:[4,0]},
    {id:"knight-d",to:[1,2]},
    {id:"bishop",to:[0,4]},
    {id:"hero",to:[0,5]}
  ];
  for(let i=50;i<60;i++){
    const remaining=playCertificate(LEVELS[i],i%2===0?left:right);
    assert.ok(!remaining.some(p=>p.kind==="king"&&p.side==="enemy"),
      "master stage "+(i+1)+" certificate did not capture the king");
  }
});
