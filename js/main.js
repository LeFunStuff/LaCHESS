import { LEVELS } from "./levels.js?v=redesign1";
import { legalMoves as getLegalMoves, settleInitialPieces, settleMovedPiece, validateLevel, resolvePuzzleMechanics, activeWallsForLevel } from "./physics.js?v=blocks2";

const $ = id => document.getElementById(id);
const canvas = $("board");
const ctx = canvas.getContext("2d");
const SIZE = 7;
const TILE = 120;
const COLORS = { player:"#76a7ff", enemy:"#ff6b70", neutral:"#f0eee7" };
const imageKinds = ["king","queen","rook","bishop","knight","pawn","mirror"];
const images = {};
const tinted = {};
for (const kind of imageKinds) {
  const img = new Image();
  img.src = "assets/pieces/" + kind + ".svg";
  img.onload = draw;
  images[kind] = img;
}

let screen = "menuScreen";
let levelIndex = 0;
let pieces = [];
let platforms = [];
let doors = [];
let keys = [];
let switches = [];
let collectedKeys = [];
let openDoors = [];
let toggledSwitches = [];
let activeWallGroups = [];
let selected = null;
let legal = [];
let history = [];
let moves = 0;
let animation = null;
let pendingPromotionId = null;
let busy = false;
let solved = new Set(JSON.parse(localStorage.getItem("lachess-cleared") || "[]"));
let toastTimer = 0;
let soundEnabled = true;
let audioContext = null;

const clone = value => JSON.parse(JSON.stringify(value));
const getCurrentWalls = () => activeWallsForLevel(LEVELS[levelIndex] || {}, {activeWallGroups});
const inside = (x,y) => x >= 0 && y >= 0 && x < SIZE && y < SIZE;
const occupied = (x,y,ignoreId) => pieces.find(p => p.id !== ignoreId && p.x === x && p.y === y);
let walls = [];
const wallAt = (x,y) => walls.some(p => p.x === x && p.y === y);
const blocked = (x,y) => !inside(x,y) || wallAt(x,y);

function tone(freq, duration=0.075, volume=0.035) {
  if (!soundEnabled) return;
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = freq;
    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  } catch (_) {}
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(el => el.classList.toggle("active", el.id === id));
  screen = id;
  if (id === "selectScreen") renderLevels();
}

function renderLevels() {
  const grid = $("levelGrid");
  grid.innerHTML = LEVELS.map((level,index) => {
    const unlocked = index === 0 || solved.has(index) || solved.has(index-1);
    const cleared = solved.has(index);
    return '<button class="level-card ' + (cleared ? "cleared" : "") + '" data-level="' + index + '" ' + (unlocked ? "" : "disabled") + '>' +
      '<span class="num">' + String(index+1).padStart(2,"0") + '</span>' +
      '<span class="level-status">' + (cleared ? "✓" : unlocked ? "PLAY" : "LOCKED") + '</span>' +
      '<h3>' + level.title + '</h3><p>' + level.tag + '</p></button>';
  }).join("");
  grid.querySelectorAll("[data-level]").forEach(button => {
    button.addEventListener("click", () => startLevel(Number(button.dataset.level)));
  });
  $("progressText").textContent = solved.size + " / " + LEVELS.length + " CLEARED";
  $("progressBar").style.width = (solved.size / LEVELS.length * 100) + "%";
}

function startLevel(index) {
  levelIndex = index;
  const level = LEVELS[index];
  platforms = clone(level.platforms || []);
  walls = clone(level.walls || []);
  doors = clone(level.doors || []);
  keys = clone(level.keys || []);
  switches = clone(level.switches || []);
  collectedKeys = [];
  openDoors = [];
  toggledSwitches = [];
  activeWallGroups = clone(level.initialActiveWallGroups || []);
  // Authored starts are stable; settle is a defensive check using currently active walls.
  pieces = settleInitialPieces(clone(level.pieces), platforms, SIZE, getCurrentWalls(), doors, openDoors);
  const issues = validateLevel({...level,pieces}, SIZE);
  if (issues.length) {
    console.error("Invalid Checkfall stage " + (index + 1) + ":", issues);
    showToast("STAGE DATA ERROR — CHECK CONSOLE");
    return;
  }
  selected = null;
  pendingPromotionId = null;
  $("promotionOverlay").classList.remove("show");
  legal = [];
  history = [];
  moves = 0;
  animation = null;
  busy = false;
  $("stageNumber").textContent = String(index+1).padStart(2,"0");
  $("stageTitle").textContent = level.title;
  $("stageTag").textContent = level.tag;
  $("missionTitle").textContent = level.mission;
  $("missionText").textContent = level.description;
  $("objectiveText").textContent = level.objective;
  $("hintText").textContent = level.hint;
  $("hintBox").style.display = "none";
  $("parText").textContent = "PAR " + level.par + " MOVES";
  $("moveCount").textContent = "0 MOVES";
  $("boardHint").textContent = "SELECT A PIECE";
  $("nextBtn").disabled = !solved.has(index);
  $("winOverlay").classList.remove("show");
  showScreen("gameScreen");
  draw();
}

function movesFor(piece) {
  return getLegalMoves(piece, pieces, platforms, SIZE, getCurrentWalls(), doors, openDoors);
}

function updatePuzzleMechanics(movedPiece,fromPosition=null) {
  const beforeKeys=collectedKeys.length;
  const state=resolvePuzzleMechanics(LEVELS[levelIndex],pieces,{collectedKeys,toggledSwitches,activeWallGroups},movedPiece,fromPosition);
  collectedKeys=state.collectedKeys;
  toggledSwitches=state.toggledSwitches;
  activeWallGroups=state.activeWallGroups;
  openDoors=state.openDoors;
  if(state.crushedPieceIds.length){
    pieces=pieces.filter(piece=>!state.crushedPieceIds.includes(piece.id));
    if(selected&&state.crushedPieceIds.includes(selected.id))selected=null;
    legal=[];
    tone(120,0.22,0.06);
    showToast("PURPLE BLOCKS CLOSED — PIECE LOST");
  }
  if(collectedKeys.length>beforeKeys){tone(780,0.12,0.04);showToast("KEY ACQUIRED");}
  if(state.promotedPieceId){pendingPromotionId=state.promotedPieceId;tone(920,0.16,0.045);}
}

function saveSnapshot() {
  history.push({ pieces:clone(pieces), moves, collectedKeys:[...collectedKeys], openDoors:[...openDoors], toggledSwitches:[...toggledSwitches], activeWallGroups:[...activeWallGroups] });
  if (history.length > 80) history.shift();
  updateControls();
}

function doMove(piece,x,y) {
  if (busy) return;
  const moving = pieces.find(item => item.id === piece.id);
  if (!moving || !movesFor(moving).some(([mx,my]) => mx === x && my === y)) return;

  saveSnapshot();
  const from = new Map(pieces.map(item => [item.id,{x:item.x,y:item.y}]));
  const target = occupied(x,y,moving.id);
  if (target) pieces = pieces.filter(item => item.id !== target.id);
  const mover = pieces.find(item => item.id === moving.id);
  mover.x = x;
  mover.y = y;

  // Only the moved piece falls; stationary pieces remain fixed and can be used as supports.
  mover.hasMoved = true;
  const settledMover = settleMovedPiece(mover, pieces, platforms, SIZE, getCurrentWalls(), doors, openDoors);
  mover.x = settledMover.x;
  mover.y = settledMover.y;
  updatePuzzleMechanics(mover,from.get(mover.id));
  if(!pieces.some(piece=>piece.id===mover.id)){
    moves++;selected=null;legal=[];busy=false;draw();updateControls();
    if(!pieces.some(piece=>piece.side==="enemy"&&piece.kind==="king"))completeLevel();
    return;
  }
  // If collecting a key or pressing a switch opens a gate beneath the piece,
  // let it continue falling through that newly opened cell.
  const beforeUnlockFall={x:mover.x,y:mover.y};
  const afterUnlockFall=pieces.some(piece=>piece.id===mover.id)
    ? settleMovedPiece(mover,pieces,platforms,SIZE,getCurrentWalls(),doors,openDoors)
    : mover;
  if(pieces.some(piece=>piece.id===mover.id)&&(afterUnlockFall.y!==mover.y||afterUnlockFall.x!==mover.x)){
    mover.x=afterUnlockFall.x;mover.y=afterUnlockFall.y;
    updatePuzzleMechanics(mover,beforeUnlockFall);
  }
  moves++;
  selected = null;
  legal = [];
  busy = true;

  const falls = pieces.map(item => {
    const start = from.get(item.id) || {x:item.x,y:item.y};
    return {
      id:item.id,
      from:start,
      via:item.id === mover.id ? {x,y} : start,
      to:{x:item.x,y:item.y}
    };
  }).filter(item =>
    item.from.x !== item.via.x || item.from.y !== item.via.y ||
    item.via.x !== item.to.x || item.via.y !== item.to.y
  );

  animation = {
    pieces:falls,
    start:performance.now(),
    travel:165,
    fall:Math.max(0,...falls.map(item => Math.max(0,item.to.y-item.via.y)))*135
  };
  tone(410,0.08);
  $("boardHint").textContent = falls.some(item => item.to.y > item.from.y) ? "GRAVITY — PIECES SETTLING" : "PIECE SETTLED";
  updateControls();
  requestAnimationFrame(animateMove);
}

function animateMove(now) {
  if (!animation) return;
  const total = animation.travel + animation.fall + 90;
  if (now - animation.start >= total) {
    animation = null;
    busy = false;
    draw();
    if (pendingPromotionId) {
      $("promotionOverlay").classList.add("show");
      return;
    }
    if (pieces.some(p => p.side === "enemy" && p.kind === "king")) {
      showToast("Pieces settled. Your move.");
    } else {
      completeLevel();
    }
    return;
  }
  draw();
  requestAnimationFrame(animateMove);
}

function visualPosition(piece) {
  if (!animation) return {x:piece.x,y:piece.y};
  const motion = animation.pieces.find(item => item.id === piece.id);
  if (!motion) return {x:piece.x,y:piece.y};
  const elapsed = performance.now() - animation.start;
  const moveT = Math.min(1,elapsed / animation.travel);
  const ease = 1 - Math.pow(1-moveT,3);
  if (elapsed <= animation.travel) {
    return {
      x:motion.from.x + (motion.via.x-motion.from.x)*ease,
      y:motion.from.y + (motion.via.y-motion.from.y)*ease
    };
  }
  const fallT = animation.fall ? Math.min(1,(elapsed-animation.travel)/animation.fall) : 1;
  const dropEase = 1 - Math.pow(1-fallT,3);
  return {
    x:motion.via.x + (motion.to.x-motion.via.x)*dropEase,
    y:motion.via.y + (motion.to.y-motion.via.y)*dropEase
  };
}

function completeLevel() {
  busy = false;
  animation = null;
  tone(660,0.15,0.05);
  setTimeout(() => tone(880,0.2,0.04),110);
  solved.add(levelIndex);
  localStorage.setItem("lachess-cleared",JSON.stringify([...solved]));
  renderLevels();
  $("nextBtn").disabled = levelIndex === LEVELS.length-1;
  $("winMessage").textContent = "You cleared " + LEVELS[levelIndex].title + " in " + moves + " move" + (moves === 1 ? "" : "s") + ".";
  $("winNext").textContent = levelIndex < LEVELS.length-1 ? "NEXT STAGE →" : "BACK TO LEVELS";
  $("winOverlay").classList.add("show");
  draw();
}

function updateControls() {
  $("undoBtn").disabled = !history.length || busy;
  $("moveCount").textContent = moves + " MOVE" + (moves === 1 ? "" : "S");
}

function drawBoard() {
  ctx.fillStyle = "#e6e4dc";
  ctx.fillRect(0,0,840,840);
  for (let y=0;y<SIZE;y++) for (let x=0;x<SIZE;x++) {
    ctx.fillStyle = (x+y)%2 ? "#d7d5cd" : "#f1efe8";
    ctx.fillRect(x*TILE,y*TILE,TILE,TILE);
    ctx.strokeStyle = "#c4c2ba";
    ctx.lineWidth = 1;
    ctx.strokeRect(x*TILE+0.5,y*TILE+0.5,TILE-1,TILE-1);
  }
  if (selected) {
    ctx.fillStyle = "#c8ef83";
    ctx.globalAlpha = 0.48;
    ctx.fillRect(selected.x*TILE,selected.y*TILE,TILE,TILE);
    ctx.globalAlpha = 1;
  }
  for (const [x,y] of legal) {
    const target = occupied(x,y);
    ctx.beginPath();
    ctx.arc(x*TILE+TILE/2,y*TILE+TILE/2,target ? 37 : 11,0,Math.PI*2);
    ctx.fillStyle = target ? "#ff6b70cc" : "#28303dcc";
    ctx.fill();
    if (target) {
      ctx.strokeStyle = "#f8f7f0";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }
  drawPlatforms();
  drawWalls();
  drawDoors();
  drawObjects();
  ctx.strokeStyle = "#3b4049";
  ctx.lineWidth = 5;
  ctx.strokeRect(2.5,2.5,835,835);
}

function drawWalls() {
  const allWalls=[...walls,...(LEVELS[levelIndex].toggleWalls||[]).filter(w=>activeWallGroups.includes(w.group))];
  for (const wall of allWalls) {
    const x=wall.x*TILE+7,y=wall.y*TILE+7;
    ctx.save();
    const isToggle=(LEVELS[levelIndex].toggleWalls||[]).some(w=>w.x===wall.x&&w.y===wall.y&&activeWallGroups.includes(w.group));
    ctx.fillStyle=isToggle?"#a66be0":"#454b55";
    ctx.strokeStyle=isToggle?"#573879":"#252a31";
    ctx.lineWidth=5;
    ctx.fillRect(x,y,TILE-14,TILE-14);
    ctx.strokeRect(x,y,TILE-14,TILE-14);
    if(isToggle){ctx.fillStyle="#e0c5ff";ctx.fillRect(x+10,y+10,TILE-34,TILE-34);}
    ctx.restore();
  }
}

function drawDoors() {
  for (const door of doors) {
    if (openDoors.includes(door.id)) continue;
    const x=door.x*TILE+8,y=door.y*TILE+8;
    ctx.save();
    ctx.fillStyle="#e6b95f";ctx.strokeStyle="#75541f";ctx.lineWidth=5;
    ctx.fillRect(x,y,TILE-16,TILE-16);ctx.strokeRect(x,y,TILE-16,TILE-16);
    ctx.fillStyle="#fff0bd";ctx.fillRect(x+42,y+18,20,72);
    ctx.restore();
  }
}
function drawObjects() {
  for (const key of keys) if (!collectedKeys.includes(key.id)) {
    ctx.save();ctx.translate(key.x*TILE+60,key.y*TILE+60);ctx.rotate(Math.PI/4);
    ctx.fillStyle="#f2c75b";ctx.strokeStyle="#74521d";ctx.lineWidth=5;
    ctx.fillRect(-15,-15,30,30);ctx.strokeRect(-15,-15,30,30);
    ctx.restore();
  }
  for (const sw of switches) {
    const pressed=sw.mode==="toggle"?toggledSwitches.includes(sw.id):pieces.some(p=>p.x===sw.x&&p.y===sw.y);
    ctx.beginPath();ctx.arc(sw.x*TILE+60,sw.y*TILE+60,23,0,Math.PI*2);
    ctx.fillStyle=pressed?"#b9ef68":"#9299a3";ctx.fill();
    ctx.strokeStyle="#26313a";ctx.lineWidth=5;ctx.stroke();
  }
  for (const trigger of LEVELS[levelIndex].triggers||[]) {
    const x=trigger.x*TILE+60,y=trigger.y*TILE+60;
    const active=activeWallGroups.includes(trigger.group);
    ctx.save();
    ctx.beginPath();ctx.arc(x,y,25,0,Math.PI*2);
    ctx.fillStyle=active?"#9c68d1":"#c6a4e8";ctx.fill();
    ctx.strokeStyle="#50346b";ctx.lineWidth=6;ctx.stroke();
    ctx.beginPath();ctx.arc(x,y,12,0,Math.PI*2);
    ctx.strokeStyle="#f1dcff";ctx.lineWidth=4;ctx.stroke();
    ctx.fillStyle="#f1dcff";ctx.font="bold 17px monospace";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText("↻",x,y+1);
    ctx.restore();
  }
}

function drawPlatforms() {
  // Platforms are solid-looking block tiles. Physics still treats them as
  // one-way supports: pieces can move through them by chess move, then land
  // on them when falling from above.
  for (const platform of platforms) {
    const x=platform.x*TILE+4, y=platform.y*TILE+4, s=TILE-8;
    ctx.save();
    ctx.shadowColor="#151b2480";
    ctx.shadowBlur=7;
    ctx.shadowOffsetY=7;
    // Main block body.
    ctx.fillStyle="#527d35";
    ctx.fillRect(x,y,s,s);
    ctx.shadowColor="transparent";
    // Top face.
    ctx.fillStyle="#a9e86a";
    ctx.fillRect(x+2,y+2,s-4,Math.round(s*.28));
    // Front face and side bevel.
    ctx.fillStyle="#78b844";
    ctx.fillRect(x+2,y+Math.round(s*.28),s-4,s-Math.round(s*.28)-2);
    ctx.fillStyle="#47712f";
    ctx.beginPath();
    ctx.moveTo(x+s-12,y+Math.round(s*.28));
    ctx.lineTo(x+s-2,y+Math.round(s*.28)+7);
    ctx.lineTo(x+s-2,y+s-2);
    ctx.lineTo(x+s-12,y+s-10);
    ctx.closePath();
    ctx.fill();
    // Crisp upper edge gives each tile a readable block silhouette.
    ctx.strokeStyle="#d7ff9c";
    ctx.lineWidth=4;
    ctx.beginPath();
    ctx.moveTo(x+8,y+6);
    ctx.lineTo(x+s-10,y+6);
    ctx.stroke();
    ctx.restore();
  }
}

function tintedImage(kind,color) {
  const key = kind + ":" + color;
  if (tinted[key]) return tinted[key];
  const source = images[kind];
  if (!source || !source.complete || !source.naturalWidth) return null;
  const offscreen = document.createElement("canvas");
  offscreen.width = 100;
  offscreen.height = 100;
  const paint = offscreen.getContext("2d");
  paint.drawImage(source,0,0);
  paint.globalCompositeOperation = "multiply";
  paint.fillStyle = color;
  paint.fillRect(0,0,100,100);
  paint.globalCompositeOperation = "destination-in";
  paint.drawImage(source,0,0);
  tinted[key] = offscreen;
  return offscreen;
}

function drawPiece(piece) {
  const pos = visualPosition(piece);
  const x = pos.x*TILE+TILE/2;
  const y = pos.y*TILE+TILE/2;
  const color = COLORS[piece.side] || COLORS.player;
  const img = tintedImage(piece.kind,color);
  ctx.save();
  ctx.shadowColor = "#20252e55";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 5;
  if (img) {
    ctx.drawImage(img,x-52,y-55,104,110);
  } else {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 82px Georgia";
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#27313f";
    ctx.fillStyle = color;
    const glyphs = {king:"♚",queen:"♛",rook:"♜",bishop:"♝",knight:"♞",pawn:"♟"};
    ctx.strokeText(glyphs[piece.kind] || "◇",x,y);
    ctx.fillText(glyphs[piece.kind] || "◇",x,y);
  }
  ctx.restore();
}

function draw() {
  if (!ctx) return;
  drawBoard();
  for (const piece of pieces) drawPiece(piece);
  updateControls();
}

function boardInput(event) {
  if (screen !== "gameScreen" || busy || $("winOverlay").classList.contains("show")) return;
  const rect = canvas.getBoundingClientRect();
  const x = Math.floor((event.clientX-rect.left)/rect.width*SIZE);
  const y = Math.floor((event.clientY-rect.top)/rect.height*SIZE);
  if (!inside(x,y) || wallAt(x,y) || (doors.some(d=>d.x===x&&d.y===y)&&!openDoors.includes(doors.find(d=>d.x===x&&d.y===y).id))) return;
  const piece = occupied(x,y);
  if (selected && legal.some(([mx,my])=>mx===x && my===y)) {
    doMove(selected,x,y);
    return;
  }
  if (piece && piece.side === "player") {
    selected = piece;
    legal = movesFor(piece);
    $("boardHint").textContent = legal.length ? "CHOOSE A DESTINATION" : "NO LEGAL MOVES";
    tone(520,0.035,0.018);
  } else {
    selected = null;
    legal = [];
    $("boardHint").textContent = "SELECT A PIECE";
  }
  draw();
}

function undo() {
  if (!history.length || busy) return;
  const previous = history.pop();
  pieces = previous.pieces;
  moves = previous.moves;
  collectedKeys = previous.collectedKeys || [];
  openDoors = previous.openDoors || [];
  toggledSwitches = previous.toggledSwitches || [];
  activeWallGroups = previous.activeWallGroups || [];
  pendingPromotionId = null;
  $("promotionOverlay").classList.remove("show");
  selected = null;
  legal = [];
  $("boardHint").textContent = "MOVE UNDONE";
  tone(300,0.07);
  draw();
}

function restart() {
  startLevel(levelIndex);
}

function showToast(message) {
  const element = $("toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>element.classList.remove("show"),1900);
}

canvas.addEventListener("pointerdown",boardInput);
$("playBtn").onclick = () => startLevel(0);
$("levelsBtn").onclick = () => showScreen("selectScreen");
$("brandHome").onclick = event => { event.preventDefault(); showScreen("menuScreen"); };
document.querySelectorAll("[data-screen]").forEach(button => button.onclick = () => showScreen(button.dataset.screen));
$("gameBack").onclick = () => showScreen("selectScreen");
$("undoBtn").onclick = undo;
$("restartBtn").onclick = restart;
$("hintBtn").onclick = () => {
  const box = $("hintBox");
  box.style.display = box.style.display === "none" ? "block" : "none";
};
$("nextBtn").onclick = () => { if (levelIndex < LEVELS.length-1 && solved.has(levelIndex)) startLevel(levelIndex+1); };
$("winLevels").onclick = () => { $("winOverlay").classList.remove("show"); showScreen("selectScreen"); };
$("winNext").onclick = () => {
  $("winOverlay").classList.remove("show");
  if (levelIndex < LEVELS.length-1) startLevel(levelIndex+1);
  else showScreen("selectScreen");
};
$("soundBtn").onclick = () => {
  soundEnabled = !soundEnabled;
  $("soundBtn").textContent = soundEnabled ? "♪" : "×";
  $("soundBtn").setAttribute("aria-label",soundEnabled ? "Mute sound" : "Enable sound");
  if (soundEnabled) tone(620,0.08);
};
document.addEventListener("keydown",event => {
  if (event.key.toLowerCase() === "u" && screen === "gameScreen") undo();
  if (event.key.toLowerCase() === "r" && screen === "gameScreen") restart();
  if (event.key === "Escape") {
    $("promotionOverlay").classList.remove("show");
    pendingPromotionId = null;
    if ($("winOverlay").classList.contains("show")) $("winOverlay").classList.remove("show");
    else if (screen === "gameScreen") showScreen("selectScreen");
    else showScreen("menuScreen");
  }
});

document.querySelectorAll("[data-promote]").forEach(button=>{
  button.addEventListener("click",()=>{
    if(!pendingPromotionId)return;
    const piece=pieces.find(p=>p.id===pendingPromotionId);
    if(!piece)return;
    const choices=LEVELS[levelIndex].promotionChoices||["queen","rook","bishop","knight"];
    const choice=button.dataset.promote;
    if(!choices.includes(choice))return;
    piece.kind=choice;
    pendingPromotionId=null;
    $("promotionOverlay").classList.remove("show");
    showToast("PROMOTED TO "+choice.toUpperCase());
    draw();
    if(!pieces.some(p=>p.side==="enemy"&&p.kind==="king"))completeLevel();
  });
});

renderLevels();
draw();
