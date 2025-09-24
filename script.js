  const canvas = document.getElementById("bg");
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // load images
  const kittyImg = new Image();
  kittyImg.src = "images/hello-kitty.png";

  const matchaImg = new Image();
  matchaImg.src = "images/matcha.png"; // transparent cup icon

  const items = [];

  function createItem() {
    const typeRand = Math.random();
    let type = "star";
    if (typeRand > 0.7 && typeRand < 0.9) type = "kitty";
    else if (typeRand >= 0.9) type = "matcha";

    items.push({
      x: Math.random() * canvas.width,
      y: canvas.height + 50,
      size: type === "star" ? Math.random() * 3 + 2 : 50,
      speed: Math.random() * 1 + 0.4,
      type,
      alpha: Math.random(), // for twinkle
      wobble: Math.random() * 100
    });
  }

  function drawItem(item) {
    if (item.type === "star") {
      ctx.fillStyle = 'rgba(255,255,255,${item.alpha})';
      ctx.beginPath();
      ctx.arc(item.x, item.y, item.size, 0, Math.PI * 2);
      ctx.fill();
      // make stars twinkle
      item.alpha += (Math.random() - 0.5) * 0.05;
      if (item.alpha < 0.2) item.alpha = 0.2;
      if (item.alpha > 1) item.alpha = 1;
    } else if (item.type === "kitty") {
      ctx.drawImage(kittyImg, item.x, item.y, item.size, item.size);
    } else if (item.type === "matcha") {
      ctx.drawImage(matchaImg, item.x, item.y, item.size, item.size);
    }
  }

  function animate() {
    ctx.fillStyle = "#ffcce6"; // pink background
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < items.length; i++) {
      let item = items[i];
      item.y -= item.speed;
      item.x += Math.sin((item.y + item.wobble) / 50) * 0.5; // wobble effect
      drawItem(item);
      if (item.y < -60) items.splice(i, 1);
    }

    if (Math.random() < 0.3) createItem();

    requestAnimationFrame(animate);
  }

  // wait until images load before animating
  kittyImg.onload = () => {
    matchaImg.onload = () => {
      animate();
    };
  };