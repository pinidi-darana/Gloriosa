console.log("Gloriosa is alive");
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

let mouseX = canvas.width/2;
let mouseY = canvas.height/2;
let vine =[];
let tipX =mouseX;
let tipY =mouseY;
let flowers=[];
const MIN_POINT_DISTANCE =4;

window.addEventListener("mousemove", function(event) {
    const rect = canvas.getBoundingClientRect();
    mouseX= (event.clientX - rect.left)*(canvas.width/rect.width);
    mouseY = (event.clientY - rect.top)*(canvas.height/rect.height);


   // draw();
    //console.log(mouseX, mouseY);
});

canvas.addEventListener("mousedown", function(){
    flowers.push({
        x: tipX,
        y: tipY,
        size:0
    });
});


function draw(timestamp = 0 ) {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    tipX += (mouseX - tipX) *0.1;
    tipY +=(mouseY - tipY) *0.1;
    let lastPoint = vine[vine.length-1];
    if (!lastPoint){
        vine.push({
            x: tipX,
            y: tipY
        });
    } else {

        let dx = tipX - lastPoint.x;
        let dy = tipY - lastPoint.y;

        let distance = Math.sqrt(dx * dx+dy*dy);
        if (distance>= MIN_POINT_DISTANCE){
            vine.push({
                x: tipX,
                y:tipY
            });
        }
    };
} 
    //if (vine.length>500){
    //    vine.shift();
    //}
    ctx.beginPath();
    if (vine.length > 0) {
        let firstSway = Math.sin(timestamp/900)*2.5;
        ctx.moveTo(vine[0].x+firstSway, vine[0].y);
        for (let i = 1; i <vine.length; i++){
            let sway= Math.sin(timestamp /900+i*0.12)*2.5;
            ctx.lineTo(
                vine[i].x + sway,
                vine[i].y);
        }
        ctx.strokeStyle="green";
        ctx.lineWidth=5;
        ctx.lineCap ="round";
        ctx.lineJoin="round";
        ctx.stroke();
    }

    for (let flower of flowers){
        if (flower.size<1){
            flower.size = Math.min(1, flower.size+ 0.025);
        }
        let s=flower.size;
        for (let i =0;i<6; i++) {
            let angle= (i/6)*Math.PI*2;

            let petalX=flower.x + Math.cos(angle)*9*s;
            let petalY=flower.y+ Math.sin(angle)*9*s;

            ctx.beginPath();
            ctx.arc(petalX, petalY,5*s,0,Math.PI*2);

            ctx.fillStyle="red";
            ctx.fill();
            
        }
        ctx.beginPath();
        ctx.arc(flower.x,flower.y, 4*s,0,Math.PI*2);
        ctx.fillStyle="yellow";
        ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(tipX, tipY, 10, 0 , Math.PI*2);
    ctx.fillStyle="#1c7326";
    ctx.shadowBlur=20;
    ctx.shadowColor="rgba(28, 115, 38, 0.5)";
    ctx.fill();
    ctx.shadowBlur = 0;
    requestAnimationFrame(draw);
draw();

