// components/ImageCanvas.js
import { useRef, useEffect } from 'react';

const ImageCanvas = ({ imageUrl, coordinates, onDraw }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const image = new Image();
    image.src = imageUrl;

    let mydict = {};

    coordinates.forEach((c) => {
      if (typeof mydict[c.classname] === "undefined")
        mydict[c.classname] = "#" + Math.floor(Math.random() * 16777215).toString(16);
    });

    image.onload = function () {
      ctx.drawImage(image, 0, 0);
      coordinates.forEach((c) => {
        const yMin = c.yMin;
        const yMax = c.yMax;
        const xMin = c.xMin;
        const xMax = c.xMax;
        ctx.beginPath();
        ctx.lineWidth = "5";
        ctx.strokeStyle = mydict[c.classname];
        ctx.rect(xMin, yMin, xMax - xMin, yMax - yMin);
        ctx.fillStyle = mydict[c.classname];
        ctx.font = "bold 10pt sans-serif";
        ctx.fillText(c.classname, xMin, yMin - 2);
        ctx.stroke();
      });
    };
  }, [imageUrl, coordinates]);

  return <canvas ref={canvasRef} width={800} height={600}></canvas>;
};

export default ImageCanvas;
