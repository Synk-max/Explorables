import { useRef, useEffect, useState } from "react";

function Graph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nOfRectangles,setNOfRectangles]=useState(10);
 

   function calculateArea() {
    let area = 0;
    let width = 5.8 / nOfRectangles;

    for (let i = 0; i < nOfRectangles; i++) {
        let x = i * width;
        let height = x * x;

        area = area + width * height;
    }

    return area;
}
  useEffect(()=>{
    const canvas = canvasRef.current;
    if(!canvas) return;


    const ctx=canvas.getContext("2d")
    if(!ctx) return;
    ctx.clearRect(0,0,700,400);

    //start horizontal axis
    ctx.strokeStyle="black";
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(20,360);
    ctx.lineTo(650,360);
    ctx.stroke();

    //start vertical axis
    ctx.beginPath();
    ctx.moveTo(20,20);
    ctx.lineTo(20,360);
    ctx.stroke();

    //Rectangles
    let rectWidth = 5.8/nOfRectangles;

    ctx.fillStyle = "rgba(46, 46, 46, 0.3)";
    ctx.strokeStyle = "black";
    ctx.lineWidth=1;

    for(let i=0;i<nOfRectangles;i++){

        let x=i*rectWidth;
        let y=x*x;

        let canvasX=20+x*80;
        let canvasY =360-y*10;

        let width=rectWidth *80;
        let height =y*10;
        ctx.fillRect(canvasX, canvasY, width, height)
        ctx.strokeRect(canvasX,canvasY, width, height);

    }

   
    //parabola
    ctx.beginPath();
    ctx.strokeStyle="blue";
    ctx.lineWidth=2;
   
    for(let x=0;x<=5.8;x+=0.1){
        
        let y=x*x;
        let canvasX=20+x*80;
        let canvasY=360-y*10;
        if(x===0){
            ctx.moveTo(canvasX, canvasY);
        }
        else{
            ctx.lineTo(canvasX,canvasY);
        }
        ctx.stroke();
    }


  },[nOfRectangles]);
    
  //Area Calculations
  
    return (
        <div>
            <canvas className="canvas"
            ref={canvasRef}
            width={700}
            height={400}
            style={{border:"1px solid black"}}
            />

            <input className="canvas" type="range" min="1" max="100" value={nOfRectangles} 
            onChange={(e)=>
                setNOfRectangles(Number(e.target.value))}
            />
            
            <p>Number of Rectangles: {nOfRectangles}</p>
            <p>Area of the rectangles: {calculateArea().toFixed(2)}</p>

            </div>
    );
}


export default Graph;