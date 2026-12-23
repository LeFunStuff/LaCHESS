import { LEVELS } from "./levels.js";

const $ = id => document.getElementById(id);
const canvas = $("board");
const ctx = canvas.getContext("2d");
const SIZE = 7;
const TILE = 120;
const COLORS = { player:"#58a9d8", enemy:"#e85d50", neutral:"#f3e7cc" };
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
let selected = null;
let legal = [];
let history = [];
let moves = 0;
let animation = null;
let busy = false;
let solved = new Set(JSON.parse(localStorage.getItem("lachess-cleared") || "[]"));
let toastTimer = 0;
let soundEnabled = true;
let audioContext = null;

const clone = value => JSON.parse(JSON.stringify(value));
const inside = (x,y) => x >= 0 && y >= 0 && x < SIZE && y < SIZE;
const occupied = (x,y,ignoreId) => pieces.find(p => p.id !== ignoreId && p.x === x && p.y === y);
const platformAt = (x,y) => platforms.some(p => p.x === x && p.y === y);
const blocked = (x,y) => !inside(x,y) || platformAt(x,y);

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
  pieces = clone(level.pieces);
  platforms = clone(level.platforms || []);
  selected = null;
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
  const result = [];
  const directions = [];
  if (piece.kind === "pawn") {
    const forward = piece.side === "enemy" ? 1 : -1;
    const nx = piece.x, ny = piece.y + forward;
    if (inside(nx,ny) && !blocked(nx,ny) && !occupied(nx,ny)) result.push([nx,ny]);
    for (const dx of [-1,1]) {
      const x = piece.x + dx, y = piece.y + forward;
      const target = occupied(x,y);
      if (inside(x,y) && !blocked(x,y) && target && target.side !== piece.side) result.push([x,y]);
    }
    return result;
  }
  if (piece.kind === "knight") {
    for (const [dx,dy] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]) {
      const x = piece.x + dx, y = piece.y + dy, target = occupied(x,y);
      if (inside(x,y) && !blocked(x,y) && (!target || target.side !== piece.side)) result.push([x,y]);
    }
    return result;
  }
  if (["rook","queen"].includes(piece.kind)) directions.push([1,0],[-1,0],[0,1],[0,-1]);
  if (["bishop","queen"].includes(piece.kind)) directions.push([1,1],[1,-1],[-1,1],[-1,-1]);
  if (piece.kind === "king") directions.push([1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]);
  for (const [dx,dy] of directions) {
    let x = piece.x + dx, y = piece.y + dy;
    while (inside(x,y) && !platformAt(x,y)) {
      const target = occupied(x,y);
      if (target) {
        if (target.side !== piece.side) result.push([x,y]);
        break;
      }
      result.push([x,y]);
      if (piece.kind === "king") break;
      x += dx;
      y += dy;
    }
  }
  return result;
}

function landingSquare(piece,x,y) {
  let row = y;
  while (row < SIZE-1 && !platformAt(x,row+1) && !occupied(x,row+1,piece.id)) row++;
  return row;
}

function saveSnapshot() {
  history.push({ pieces:clone(pieces), moves });
  if (history.length > 80) history.shift();
  updateControls();
}

function doMove(piece,x,y) {
  if (busy) return;
  const from = {x:piece.x,y:piece.y};
  const target = occupied(x,y);
  saveSnapshot();
  if (target) pieces = pieces.filter(item => item.id !== target.id);
  const mover = pieces.find(item => item.id === piece.id);
  const finalY = landingSquare(mover,x,y);
  mover.x = x;
  mover.y = finalY;
  moves++;
  selected = null;
  legal = [];
  busy = true;
  animation = {id:mover.id, from, to:{x,y}, land:{x,y:finalY}, start:performance.now(), travel:145, fall:Math.max(0,finalY-y)*115};
  tone(410,0.08);
  $("boardHint").textContent = finalY > y ? "GRAVITY!" : "PIECE SETTLED";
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
    if (pieces.some(p => p.side === "enemy" && p.kind === "king")) {
      showToast("Piece settled. Your move.");
    } else {
      completeLevel();
    }
    return;
  }
  draw();
  requestAnimationFrame(animateMove);
}

function visualPosition(piece) {
  if (!animation || animation.id !== piece.id) return {x:piece.x,y:piece.y};
  const elapsed = performance.now() - animation.start;
  const moveT = Math.min(1,elapsed / animation.travel);
  const ease = 1 - Math.pow(1-moveT,3);
  if (elapsed <= animation.travel) {
    return {
      x:animation.from.x + (animation.to.x-animation.from.x)*ease,
      y:animation.from.y + (animation.to.y-animation.from.y)*ease
    };
  }
  const fallT = animation.fall ? Math.min(1,(elapsed-animation.travel)/animation.fall) : 1;
  const dropEase = 1 - Math.pow(1-fallT,3);
  return {x:animation.to.x,y:animation.to.y+(animation.land.y-animation.to.y)*dropEase};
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
  ctx.fillStyle = "#c9a36f";
  ctx.fillRect(0,0,840,840);
  for (let y=0;y<SIZE;y++) for (let x=0;x<SIZE;x++) {
    ctx.fillStyle = (x+y)%2 ? "#c29a64" : "#e0c18d";
    ctx.fillRect(x*TILE,y*TILE,TILE,TILE);
    ctx.strokeStyle = "#5a4027";
    ctx.lineWidth = 1;
    ctx.strokeRect(x*TILE+0.5,y*TILE+0.5,TILE-1,TILE-1);
  }
  if (selected) {
    ctx.fillStyle = "#fff0a0";
    ctx.globalAlpha = 0.48;
    ctx.fillRect(selected.x*TILE,selected.y*TILE,TILE,TILE);
    ctx.globalAlpha = 1;
  }
  for (const [x,y] of legal) {
    const target = occupied(x,y);
    ctx.beginPath();
    ctx.arc(x*TILE+TILE/2,y*TILE+TILE/2,target ? 37 : 11,0,Math.PI*2);
    ctx.fillStyle = target ? "#e54d43bb" : "#273b2dcc";
    ctx.fill();
    if (target) {
      ctx.strokeStyle = "#fff0d4";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }
  drawPlatforms();
  ctx.strokeStyle = "#513a25";
  ctx.lineWidth = 5;
  ctx.strokeRect(2.5,2.5,835,835);
}

function drawPlatforms() {
  const rows = new Map();
  for (const platform of platforms) {
    if (!rows.has(platform.y)) rows.set(platform.y,[]);
    rows.get(platform.y).push(platform.x);
  }
  for (const [row,columns] of rows) {
    columns.sort((a,b)=>a-b);
    let start = columns[0], end = columns[0];
    const spans = [];
    for (let i=1;i<columns.length;i++) {
      if (columns[i] === end+1) end = columns[i];
      else { spans.push([start,end]); start = end = columns[i]; }
    }
    spans.push([start,end]);
    for (const [left,right] of spans) {
      const x = left*TILE+5, y = row*TILE+8, width = (right-left+1)*TILE-10;
      ctx.save();
      ctx.shadowColor = "#142d1a88";
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 5;
      ctx.fillStyle = "#217b3d";
      ctx.strokeStyle = "#163c24";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.roundRect(x,y,width,29,8);
      ctx.fill();
      ctx.stroke();
      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "#8df078";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x+12,y+8);
      ctx.lineTo(x+width-12,y+8);
      ctx.stroke();
      ctx.restore();
    }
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
  ctx.shadowColor = "#30231788";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 5;
  if (img) {
    ctx.drawImage(img,x-52,y-55,104,110);
  } else {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 82px Georgia";
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#18242b";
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
  if (!inside(x,y) || platformAt(x,y)) return;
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
    if ($("winOverlay").classList.contains("show")) $("winOverlay").classList.remove("show");
    else if (screen === "gameScreen") showScreen("selectScreen");
    else showScreen("menuScreen");
  }
});

renderLevels();
draw();
