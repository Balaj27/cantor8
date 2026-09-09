'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import * as THREE from 'three';

export default function HeroThree() {
  return (
    <main className="hero hero_three" data-section="light">
      <div className="wrapper_hero">
        <div className="flexbox_hero">
          <div className="heading_hero">
            <div className="hero_headline">
              <h1 className="h1">
                Enterprise-Grade<br />
                Infrastructure on Canton
              </h1>
            </div>
            <div className="button_wrap">
              <a href="/contact" className="button w-inline-block">
                <div className="flex_button_general">
                  <div>
                    <span className="line-inner" data-text="Get in Touch">Get in Touch</span>
                  </div>
                  <div className="arrow_button">
                    <div className="arrow_icon" />
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="caption">
            <div>scroll down</div>
          </div>
        </div>
      </div>

      <div className="background_webgl">
        <MeshCanvas />
      </div>

      <section id="built-for" className="built_for">
        <div className="wrapper_general">
          <div className="box_heading">
            <div className="tagline">
              <div className="tag_txt">
                <div className="cube_tag" />
                <div>FOUNDATION</div>
              </div>
            </div>
            <div className="heading">
              <h2 className="h2">Built for Institutional Workflows</h2>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------- Gravitational Mesh (fixed) ---------- */
/* ---------- Gravitational Mesh: visible ONLY under the cursor ---------- */
const MeshCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const mouse = new THREE.Vector2(0, 0);
    const targetMouse = new THREE.Vector2(0, 0);
    const clock = new THREE.Clock();

    const geometry = new THREE.PlaneGeometry(50, 50, 80, 80);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uColor: { value: new THREE.Color(0xffffff) },
        uStrength: { value: 0 }, // 0 = completely hidden until the cursor moves
      },
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uStrength;
        varying float vIntensity;

        void main() {
          vec3 pos = position;
          vec2 mousePos = uMouse * 25.0;
          float mouseDist = distance(pos.xy, mousePos);

          // warp exists only around the cursor, scaled by uStrength
          float warp = (1.0 - smoothstep(0.0, 9.0, mouseDist)) * uStrength;
          pos.z += warp * 5.5;
          vIntensity = warp;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vIntensity;
        void main() {
          // alpha comes ONLY from the cursor warp — nothing else is drawn
          float alpha = smoothstep(0.02, 0.5, vIntensity) * 0.95;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      wireframe: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI / 5;
    scene.add(mesh);

    let strengthTarget = 0;

    const handleMouseMove = (event: MouseEvent) => {
      targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
      strengthTarget = 1; // reveal on first move
    };
    const handleMouseLeave = () => { strengthTarget = 0; }; // hide when cursor leaves the page

    window.addEventListener('mousemove', handleMouseMove);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    const animate = () => {
      material.uniforms.uTime.value = clock.getElapsedTime();
      mouse.lerp(targetMouse, 0.08);
      material.uniforms.uMouse.value.copy(mouse);
      const s = material.uniforms.uStrength.value as number;
      material.uniforms.uStrength.value = s + (strengthTarget - s) * 0.06;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const handleResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="mesh_canvas" />;
};