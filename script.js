

function setup() {
  createCanvas(600, 600);
  background(255);

  let findingPixelText = `
  bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
  `;

  let palette1 = {
    b: color(175,0,0),//outline more than likely orange

    s:color(255,25,25),//this will be the lighter orange
    d:color(255,191,0),//yellow main color
    f:color(255,93,0)//word color like black for visibility
  };
        startButton = new Sprite();
        startButton.img = spriteArt(startButtonText, 10, palette1);
       startButton.pos={x:285, y: 400};
        startButton.rotation =0;
        startButton.collider = "kinematic";
}


function draw() {
  noStroke()
  fill(random(colorlist));
  ellipse(mouseX, mouseY, 25, 25);
}