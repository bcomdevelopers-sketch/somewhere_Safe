
"use client";

import { useEffect, useRef } from "react";

export default function ParticleReveal({
  src,
  active = true,
  duration = 2400,
  onComplete,
}) {
  const canvasRef = useRef(null);
  const callbackRef = useRef(onComplete);

  useEffect(() => {
    callbackRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || !active || !src) return;

    const ctx = canvas.getContext("2d", {
      alpha: true,
      desynchronized: true,
    });

    if (!ctx) return;

    let animationId = null;
    let cancelled = false;
    let completed = false;
    let started = false;
    let particles = [];
    let startTime = null;

    let canvasWidth = 0;
    let canvasHeight = 0;
    let dpr = 1;

    const image = new Image();

    const random = (min, max) =>
      Math.random() * (max - min) + min;

    const easeOut = (t) =>
      1 - Math.pow(1 - t, 3);

    /*
     * Shared image fitting calculation.
     * Both particles and final image use these exact bounds.
     */
    const getImageBounds = (width, height) => {
      const scale = Math.min(
        width / image.naturalWidth,
        height / image.naturalHeight
      );

      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;

      return {
        x: (width - drawWidth) / 2,
        y: (height - drawHeight) / 2,
        width: drawWidth,
        height: drawHeight,
        scale,
      };
    };

    /*
     * Canvas dimensions and retina support.
     */
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();

      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvasWidth = rect.width;
      canvasHeight = rect.height;

      canvas.width = Math.round(canvasWidth * dpr);
      canvas.height = Math.round(canvasHeight * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      return {
        width: canvasWidth,
        height: canvasHeight,
      };
    };

    /*
     * Draw the final image using exactly the same
     * dimensions used to create the particle targets.
     */
    const drawFinalImage = () => {
      const bounds = getImageBounds(
        canvasWidth,
        canvasHeight
      );

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
      );

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      ctx.drawImage(
        image,
        bounds.x,
        bounds.y,
        bounds.width,
        bounds.height
      );

      ctx.globalAlpha = 1;
    };

    /*
     * Generate particles from the original image.
     */
    const createParticles = (width, height) => {
      const bounds = getImageBounds(width, height);

      const sample = document.createElement("canvas");

      sample.width = image.naturalWidth;
      sample.height = image.naturalHeight;

      const sampleCtx = sample.getContext("2d", {
        willReadFrequently: true,
      });

      if (!sampleCtx) return;

      sampleCtx.drawImage(image, 0, 0);

      const pixels = sampleCtx.getImageData(
        0,
        0,
        sample.width,
        sample.height
      ).data;

      /*
       * Keep particle count under control.
       * Tiny particles, without overwhelming the browser.
       */
      const step = Math.max(
        3,
        Math.ceil(
          Math.max(
            image.naturalWidth,
            image.naturalHeight
          ) / 170
        )
      );

      const maxParticles = 10000;

      particles = [];

      for (
        let y = 0;
        y < sample.height && particles.length < maxParticles;
        y += step
      ) {
        for (
          let x = 0;
          x < sample.width && particles.length < maxParticles;
          x += step
        ) {
          const sampleX = Math.min(
            sample.width - 1,
            Math.floor(x + random(0, step))
          );

          const sampleY = Math.min(
            sample.height - 1,
            Math.floor(y + random(0, step))
          );

          const index =
            (sampleY * sample.width + sampleX) * 4;

          const alpha = pixels[index + 3] / 255;

          // Preserve transparent PNG areas.
          if (alpha < 0.12) continue;

          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];

          /*
           * Target coordinates are calculated from the
           * same fitted image bounds as drawFinalImage().
           */
          const targetX =
            bounds.x + (sampleX + 0.5) * bounds.scale;

          const targetY =
            bounds.y + (sampleY + 0.5) * bounds.scale;

          particles.push({
            startX: random(-width * 0.12, width * 1.12),
            startY: random(-height * 0.12, height * 1.12),

            targetX,
            targetY,

            driftX: random(-9, 9),
            driftY: random(-12, 12),

            color: `rgb(${red}, ${green}, ${blue})`,
            alpha,

            radius: random(0.35, 0.85),

            delay: random(0, 0.22),

            brightness: random(0.75, 1),
          });
        }
      }
    };

    /*
     * Particle animation.
     */
    const animate = (now) => {
      if (cancelled || completed) return;

      if (startTime === null) {
        startTime = now;
      }

      const elapsed = (now - startTime) / Math.max(duration, 1);

      const progress = Math.min(elapsed, 1);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
      );

      ctx.globalCompositeOperation = "source-over";

      particles.forEach((particle) => {
        const localProgress = Math.max(
          0,
          Math.min(
            (progress - particle.delay) /
            (1 - particle.delay),
            1
          )
        );

        const eased = easeOut(localProgress);

        const x =
          particle.startX +
          (particle.targetX - particle.startX) * eased +
          particle.driftX * (1 - eased);

        const y =
          particle.startY +
          (particle.targetY - particle.startY) * eased +
          particle.driftY * (1 - eased);

        const fade = Math.min(localProgress * 3, 1);

        ctx.globalAlpha =
          particle.alpha *
          particle.brightness *
          fade;

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
          x,
          y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fill();
      });

      ctx.globalAlpha = 1;

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      } else {
        /*
         * No canvas resizing or image scaling happens here.
         * The final image is drawn into the same fitted bounds.
         */
        completed = true;

        drawFinalImage();

        callbackRef.current?.();
      }
    };

    /*
     * Start animation exactly once.
     */
    const start = () => {
      if (cancelled || started) return;

      if (!image.naturalWidth || !image.naturalHeight) return;

      started = true;

      const dimensions = resizeCanvas();

      if (!dimensions.width || !dimensions.height) {
        started = false;
        return;
      }

      createParticles(
        dimensions.width,
        dimensions.height
      );

      if (!particles.length) {
        completed = true;
        drawFinalImage();
        callbackRef.current?.();
        return;
      }

      startTime = null;

      animationId = requestAnimationFrame(animate);
    };

    /*
     * Image loading.
     */
    image.onload = start;

    image.onerror = () => {
      console.error("Could not load photograph:", src);
    };

    image.src = src;

    // Handle images already present in browser cache.
    if (image.complete && image.naturalWidth > 0) {
      start();
    }

    return () => {
      cancelled = true;

      if (animationId !== null) {
        cancelAnimationFrame(animationId);
      }

      image.onload = null;
      image.onerror = null;

      particles = [];
    };
  }, [src, active, duration]);

  return (
    <canvas
      ref={canvasRef}
      className="particle-reveal-canvas"
      aria-hidden="true"
    />
  );
}
