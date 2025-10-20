
// D:

var seed;
var txs = []; // x positions
var tys = []; // y positions
var rs = []; // base rot
var crs = []; // current rot
var timers = []; // snap timers
var ints = []; // intervals
var spacings = [];

function setup(){
  createCanvas(windowWidth, windowHeight);
  seed = floor(random(999999999));
  randomSeed(seed);
  strokeWeight(1);
  noFill();

  // make a grid 
  var cols = 2;
  var rows = 2;
  for (var y=0; y<rows; y++){
    for (var x=0; x<cols; x++){
      txs.push(map(x,0,cols-1,-0.35,0.35));
      tys.push(map(y,0,rows-1,-0.35,0.35));
      var r = random(-PI/18, PI/18);
      rs.push(r);
      crs.push(0);
      var it = floor(random(60,180));
      ints.push(it);
      timers.push(floor(random(0,it)));
      spacings.push(random(18,34));
    }
  }
}

function draw(){
  background(255);
  translate(width/2, height/2);

  for (var i=0; i<txs.length; i++){
    push();
    translate(txs[i]*width, tys[i]*height);
    // snap
    timers[i]--;
    if (timers[i] <= 0){
      var step = floor(random(-2,3));
      var target = rs[i] + step * (PI/12);
  crs[i] = target; // instant
 
  timers[i] = ints; 
    }
    rotate(crs[i]);
    scale(0.9);
    stroke(10,230);
    var len = min(width, height);
    var count = floor(len / spacings[i]);
    for (var j=-count; j<=count; j++){
      var x = j*spacings[i];
      line(x, -len/2, x, len/2);
    }
    pop();
  }

  // border
  stroke(0,20);
  strokeWeight(1.2);
  var pad = 18;
  line(-width/2+pad, -height/2+pad, width/2-pad, -height/2+pad);
  line(-width/2+pad, height/2-pad, width/2-pad, height/2-pad);
}

function keyPressed(){
  if (key === 's' || key === 'S'){
    saveCanvas('lewitt-' + seed, 'png');
  }
}
