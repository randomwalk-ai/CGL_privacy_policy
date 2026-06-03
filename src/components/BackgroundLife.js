"use client";

import { useEffect, useRef } from "react";

export default function BackgroundLife() {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId;
    const cellSize = 32; // Standard cell size in pixels for squares
    let rows = 20;
    let cols = 20;
    
    // Initialize random grid placeholder
    let grid = [];

    // Keep track of grid history to detect static state
    let stagnationCounter = 0;
    let previousGridString = "";

    // Set dimensions and update grid sizes
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);

      // Dynamically calculate square cell counts
      const nextCols = Math.ceil(width / cellSize);
      const nextRows = Math.ceil(height / cellSize);

      // Copy old grid states or seed new areas
      const oldGrid = grid;
      const nextGrid = Array.from({ length: nextRows }, () => Array(nextCols).fill(0));
      const oldRows = oldGrid.length;
      const oldCols = oldRows > 0 ? oldGrid[0].length : 0;

      for (let r = 0; r < nextRows; r++) {
        for (let c = 0; c < nextCols; c++) {
          if (r < oldRows && c < oldCols) {
            nextGrid[r][c] = oldGrid[r][c];
          } else {
            nextGrid[r][c] = Math.random() < 0.22 ? 1 : 0;
          }
        }
      }

      grid = nextGrid;
      rows = nextRows;
      cols = nextCols;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Grid evolution logic
    const nextGen = (currentGrid) => {
      const next = Array.from({ length: rows }, () => Array(cols).fill(0));
      let changes = 0;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let neighbors = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = (r + dr + rows) % rows;
              const nc = (c + dc + cols) % cols;
              if (currentGrid[nr]?.[nc] === 1) neighbors++;
            }
          }

          const cell = currentGrid[r]?.[c] || 0;
          if (cell === 1) {
            next[r][c] = neighbors === 2 || neighbors === 3 ? 1 : 0;
            if (next[r][c] === 0) changes++;
          } else {
            next[r][c] = neighbors === 3 ? 1 : 0;
            if (next[r][c] === 1) changes++;
          }
        }
      }
      return { next, changes };
    };

    // Draw grid loop using exact squares
    const draw = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = "rgba(0, 255, 136, 0.05)"; // Subdued cyber green
      ctx.strokeStyle = "rgba(0, 255, 136, 0.015)"; // Very faint lines
      ctx.lineWidth = 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (grid[r]?.[c] === 1) {
            ctx.shadowBlur = 4;
            ctx.shadowColor = "rgba(0, 255, 136, 0.2)";
            ctx.fillRect(
              c * cellSize + 2,
              r * cellSize + 2,
              cellSize - 4,
              cellSize - 4
            );
            ctx.shadowBlur = 0;
          }
          
          ctx.strokeRect(c * cellSize, r * cellSize, cellSize, cellSize);
        }
      }
    };

    let lastTickTime = 0;
    const tickInterval = 600; // 600ms matching Flutter app Welcome Screen

    const loop = (timestamp) => {
      if (!lastTickTime) lastTickTime = timestamp;
      const elapsed = timestamp - lastTickTime;

      if (elapsed >= tickInterval) {
        lastTickTime = timestamp;
        
        const { next, changes } = nextGen(grid);
        
        // Detect stagnation
        const gridString = JSON.stringify(next);
        if (changes === 0 || gridString === previousGridString) {
          stagnationCounter++;
        } else {
          stagnationCounter = 0;
        }

        // Re-randomize if simulation freezes or all cells die out
        const population = next.reduce((acc, row) => acc + row.filter(c => c === 1).length, 0);
        
        if (stagnationCounter > 10 || population === 0) {
          grid = Array.from({ length: rows }, () =>
            Array.from({ length: cols }, () => (Math.random() < 0.22 ? 1 : 0))
          );
          stagnationCounter = 0;
        } else {
          grid = next;
        }

        previousGridString = gridString;
        draw();
      }

      animationId = requestAnimationFrame(loop);
    };

    animationId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
