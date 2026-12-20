// ---------- Upgraded Clearcoat Three.js 3D Studio ----------
    let scene, camera, renderer, modelRoot, bodyMat, stripeGroup, hlMat, tlMat, turntableMat, ringMat, hemiLight;
    let hlPools = [];
    let isLoadedGLB = false;
    let autoSpin = true;
    let lightsOn = true;
    let stripesOn = false;
    let targetTheta = 0.68, targetPhi = 1.24, targetRadius = 6.0;
    let currTheta = 0.68, currPhi = 1.24, currRadius = 6.0;
    let dragging = false, lx = 0, ly = 0, rafId = null;

    function updateStudioTheme(isDark) {
      if (hemiLight) {
        hemiLight.color.set(isDark ? 0xdde4f2 : 0xfafaf6);
        hemiLight.groundColor.set(isDark ? 0x17191f : 0xd3d3cc);
        hemiLight.intensity = isDark ? 0.95 : 1.15;
      }
      if (turntableMat) turntableMat.color.set(isDark ? 0x1c1f26 : 0xe5e5df);
      if (ringMat) ringMat.color.set(isDark ? 0x353945 : 0xc9c9c1);
    }

    function shadowTex() {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(256, 256, 24, 256, 256, 240);
      g.addColorStop(0, 'rgba(12,14,18,0.34)');
      g.addColorStop(0.55, 'rgba(12,14,18,0.12)');
      g.addColorStop(1, 'rgba(12,14,18,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512);
      return new THREE.CanvasTexture(c);
    }

    function makeWheel(tireMat, rimMat, rotorMat, caliperMat) {
      const w = new THREE.Group();
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.415, 0.415, 0.29, 36), tireMat);
      tire.rotation.z = Math.PI / 2; w.add(tire);
      const wall = new THREE.Mesh(new THREE.TorusGeometry(0.325, 0.088, 12, 36), tireMat);
      wall.rotation.y = Math.PI / 2; wall.position.x = 0.105; w.add(wall);
      const wallIn = wall.clone(); wallIn.position.x = -0.105; w.add(wallIn);

      const rimBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.285, 0.285, 0.30, 28), rimMat);
      rimBarrel.rotation.z = Math.PI / 2; w.add(rimBarrel);

      const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 24), rotorMat);
      rotor.rotation.z = Math.PI / 2; rotor.position.x = 0.05; w.add(rotor);

      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        [-0.08, 0.08].forEach((off) => {
          const sp = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.25, 0.026), rimMat);
          sp.position.set(0.142, Math.cos(a + off) * 0.13, Math.sin(a + off) * 0.13);
          sp.rotation.x = a + off;
          w.add(sp);
        });
      }

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.315, 16), caliperMat);
      cap.rotation.z = Math.PI / 2; w.add(cap);

      const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.15, 0.09), caliperMat);
      caliper.position.set(0.07, 0.10, -0.13); w.add(caliper);
      return w;
    }

    function buildWidebodyCar() {
      const car = new THREE.Group();
      const MaterialCls = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
      bodyMat = new MaterialCls({
        color: new THREE.Color(activePaint.hex),
        metalness: activePaint.metalness,
        roughness: activePaint.roughness,
        clearcoat: 1.0,
        clearcoatRoughness: 0.09,
      });

      const dark = new THREE.MeshStandardMaterial({ color: 0x15171c, metalness: 0.25, roughness: 0.55 });
      const gloss = new THREE.MeshStandardMaterial({ color: 0x101216, metalness: 0.6, roughness: 0.18 });
      const glass = new MaterialCls({ color: 0x1b232d, metalness: 0.88, roughness: 0.08, transparent: true, opacity: 0.86, clearcoat: 1.0 });
      const tireMat = new THREE.MeshStandardMaterial({ color: 0x1b1d22, roughness: 0.85 });
      const rimMat = new THREE.MeshStandardMaterial({ color: 0x2a2f38, metalness: 0.88, roughness: 0.22 });
      const rotorMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.88, roughness: 0.30 });
      const caliperMat = new THREE.MeshStandardMaterial({ color: 0xc8102e, metalness: 0.35, roughness: 0.28 });
      const chrome = new THREE.MeshStandardMaterial({ color: 0xd9dde2, metalness: 0.96, roughness: 0.12 });

      hlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xeef5ff, emissiveIntensity: 1.9, roughness: 0.08 });
      tlMat = new THREE.MeshStandardMaterial({ color: 0xd9142b, emissive: 0xff1e3c, emissiveIntensity: 1.65, roughness: 0.16 });

      // Main sculpted body profile
      const bodyShape = new THREE.Shape();
      bodyShape.moveTo(-2.36, 0.32);
      bodyShape.lineTo(2.40, 0.30);
      bodyShape.lineTo(2.48, 0.56);
      bodyShape.lineTo(2.30, 0.85);
      bodyShape.lineTo(0.88, 0.95);
      bodyShape.lineTo(0.20, 1.38);
      bodyShape.lineTo(-0.88, 1.37);
      bodyShape.lineTo(-1.84, 0.99);
      bodyShape.lineTo(-2.36, 0.96);
      bodyShape.lineTo(-2.42, 0.52);
      bodyShape.closePath();

      const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
        depth: 1.76, bevelEnabled: true, bevelThickness: 0.085, bevelSize: 0.055, bevelSegments: 5
      });
      bodyGeo.translate(0, 0, -0.88);
      car.add(new THREE.Mesh(bodyGeo, bodyMat));

      // Hood power dome + recessed scoop
      const dome = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 0.74), bodyMat);
      dome.position.set(1.50, 0.96, 0); dome.rotation.z = -0.058; car.add(dome);
      const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.44), dark);
      scoop.position.set(1.98, 0.945, 0); car.add(scoop);

      // Optional twin racing stripes
      stripeGroup = new THREE.Group();
      const sMat = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.35, metalness: 0.2 });
      [-0.19, 0.19].forEach((z) => {
        const hs = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.015, 0.16), sMat);
        hs.position.set(1.62, 1.005, z); hs.rotation.z = -0.055; stripeGroup.add(hs);
        const rs = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.015, 0.16), sMat);
        rs.position.set(-0.34, 1.432, z); stripeGroup.add(rs);
        const ts = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.015, 0.16), sMat);
        ts.position.set(-2.06, 1.028, z); stripeGroup.add(ts);
      });
      stripeGroup.visible = stripesOn;
      car.add(stripeGroup);

      // Tinted cabin windows
      const sideGlass = new THREE.Shape();
      sideGlass.moveTo(0.72, 0.99); sideGlass.lineTo(0.18, 1.32); sideGlass.lineTo(-0.80, 1.31); sideGlass.lineTo(-1.42, 1.02); sideGlass.closePath();
      const sgGeo = new THREE.ExtrudeGeometry(sideGlass, { depth: 1.94, bevelEnabled: false });
      sgGeo.translate(0, 0, -0.97);
      car.add(new THREE.Mesh(sgGeo, glass));

      const fw = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 1.56), glass);
      fw.position.set(0.54, 1.15, 0); fw.rotation.z = 0.95; car.add(fw);
      const rw = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.49, 1.50), glass);
      rw.position.set(-1.36, 1.14, 0); rw.rotation.z = -1.16; car.add(rw);

      // Aero & trim
      const splitter = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.05, 2.02), dark);
      splitter.position.set(2.30, 0.25, 0); car.add(splitter);
      const diffuser = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 1.90), dark);
      diffuser.position.set(-2.35, 0.31, 0); car.add(diffuser);
      [-0.98, 0.98].forEach((z) => {
        const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.07, 0.08), dark);
        skirt.position.set(0.02, 0.27, z); car.add(skirt);
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.33, 0.03), gloss);
        pillar.position.set(-0.34, 1.15, z); car.add(pillar);
        const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.17), bodyMat);
        mirror.position.set(0.55, 1.03, z + Math.sign(z) * 0.05); car.add(mirror);
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.035, 0.04), gloss);
        handle.position.set(-0.32, 0.88, z - Math.sign(z) * 0.02); car.add(handle);
      });

      // Widebody flares & 4 wheels
      [[1.46, 0.415, 0.94], [1.46, 0.415, -0.94], [-1.38, 0.415, 0.94], [-1.38, 0.415, -0.94]].forEach(([wx, wy, wz]) => {
        const side = Math.sign(wz);
        const flare = new THREE.Mesh(new THREE.TorusGeometry(0.455, 0.078, 12, 28, Math.PI), bodyMat);
        flare.position.set(wx, wy + 0.02, wz + side * 0.02); car.add(flare);
        const well = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.38, 22), dark);
        well.rotation.x = Math.PI / 2; well.position.set(wx, wy + 0.02, wz - side * 0.10); car.add(well);
        const wheel = makeWheel(tireMat, rimMat, rotorMat, caliperMat);
        wheel.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
        wheel.position.set(wx, wy, wz); car.add(wheel);
      });

      // Front grille + quad LED halo headlights
      const grille = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.21, 1.52), gloss);
      grille.position.set(2.47, 0.68, 0); car.add(grille);
      const lowGrille = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 1.22), dark);
      lowGrille.position.set(2.45, 0.41, 0); car.add(lowGrille);
      [-0.68, -0.50, 0.50, 0.68].forEach((z) => {
        const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 18), hlMat);
        hl.rotation.z = Math.PI / 2; hl.position.set(2.52, 0.69, z); car.add(hl);
      });
      hlPools = [];
      [-0.59, 0.59].forEach((z) => {
        const pl = new THREE.PointLight(0xf3f7ff, 0.8, 4.5);
        pl.position.set(2.9, 0.68, z); car.add(pl); hlPools.push(pl);
      });

      // Racetrack taillight bar
      const th = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.19, 1.70), gloss);
      th.position.set(-2.45, 0.78, 0); car.add(th);
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.032, 1.58), tlMat);
      topBar.position.set(-2.49, 0.84, 0); car.add(topBar);
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.032, 1.58), tlMat);
      botBar.position.set(-2.49, 0.72, 0); car.add(botBar);
      [-0.77, 0.77].forEach((z) => {
        const sb = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.15, 0.035), tlMat);
        sb.position.set(-2.49, 0.78, z); car.add(sb);
      });

      // Ducktail spoiler & quad exhaust tips
      const spoiler = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.068, 1.72), gloss);
      spoiler.position.set(-2.26, 1.03, 0); spoiler.rotation.z = 0.24; car.add(spoiler);
      [-0.66, -0.52, 0.52, 0.66].forEach((z) => {
        const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 16), chrome);
        tip.rotation.z = Math.PI / 2; tip.position.set(-2.48, 0.30, z); car.add(tip);
      });

      // Roofline shark-fin antenna
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 0.035), gloss);
      fin.position.set(-0.78, 1.45, 0); fin.rotation.z = -0.25; car.add(fin);

      // Fuel filler cap (driver rear quarter)
      const fuelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.02, 20), chrome);
      fuelCap.rotation.x = Math.PI / 2; fuelCap.position.set(-1.62, 0.89, 0.965); car.add(fuelCap);

      // Front fender side vents & crimson grille accent bar
      [-0.965, 0.965].forEach((z) => {
        const vent = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.09, 0.02), dark);
        vent.position.set(0.86, 0.72, z); car.add(vent);
      });
      const badgeBar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.028, 0.22), caliperMat);
      badgeBar.position.set(2.535, 0.69, 0.22); car.add(badgeBar);

      return car;
    }

    function init3D() {
      const container = document.getElementById('stageContainer');
      if (!window.THREE) {
        document.getElementById('webglFallback').classList.remove('hidden');
        return;
      }
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch (e) {
        document.getElementById('webglFallback').classList.remove('hidden');
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      container.insertBefore(renderer.domElement, container.firstChild);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(34, container.clientWidth / container.clientHeight, 0.1, 100);

      hemiLight = new THREE.HemisphereLight(0xfafaf6, 0xd3d3cc, 1.15);
      scene.add(hemiLight);
      const key = new THREE.DirectionalLight(0xfffaf0, 1.4); key.position.set(6, 9, 6); scene.add(key);
      const fill = new THREE.DirectionalLight(0xeef3ff, 0.85); fill.position.set(-6, 5, -5); scene.add(fill);
      const rim = new THREE.DirectionalLight(0xffffff, 0.72); rim.position.set(-2, 4, 8); scene.add(rim);

      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(6.8, 4.4),
        new THREE.MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.01; scene.add(shadow);

      turntableMat = new THREE.MeshStandardMaterial({ color: 0xe5e5df, roughness: 0.82 });
      const table = new THREE.Mesh(new THREE.CylinderGeometry(3.25, 3.35, 0.06, 72), turntableMat);
      table.position.y = -0.03; scene.add(table);

      ringMat = new THREE.MeshBasicMaterial({ color: 0xc9c9c1, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(new THREE.RingGeometry(3.20, 3.25, 96), ringMat);
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.002; scene.add(ring);

      // Crimson studio accent ring + turntable degree ticks
      const accentRing = new THREE.Mesh(
        new THREE.RingGeometry(3.38, 3.41, 96),
        new THREE.MeshBasicMaterial({ color: 0xb91c2c, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
      );
      accentRing.rotation.x = -Math.PI / 2; accentRing.position.y = 0.001; scene.add(accentRing);

      const tickMat = new THREE.MeshBasicMaterial({ color: 0x8e9198, transparent: true, opacity: 0.55 });
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const len = i % 3 === 0 ? 0.16 : 0.08;
        const tick = new THREE.Mesh(new THREE.BoxGeometry(len, 0.004, 0.018), tickMat);
        tick.position.set(Math.cos(a) * 3.55, 0.003, Math.sin(a) * 3.55);
        tick.rotation.y = -a;
        scene.add(tick);
      }

      // Overhead studio softbox light panels (classic automotive photography rig)
      const softboxMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
      [-1.1, 1.1].forEach((z) => {
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.42), softboxMat);
        panel.rotation.x = Math.PI / 2;
        panel.position.set(0, 3.55, z);
        scene.add(panel);
      });
      const mainSoftbox = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.35), new THREE.MeshBasicMaterial({ color: 0xfffef9, transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
      mainSoftbox.rotation.x = Math.PI / 2;
      mainSoftbox.position.set(0.4, 3.85, 0);
      scene.add(mainSoftbox);

      modelRoot = new THREE.Group();
      modelRoot.add(buildWidebodyCar());
      scene.add(modelRoot);

      const dom = renderer.domElement;
      dom.addEventListener('pointerdown', (e) => { dragging = true; lx = e.clientX; ly = e.clientY; dom.setPointerCapture(e.pointerId); });
      dom.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        targetTheta -= (e.clientX - lx) * 0.008;
        targetPhi = Math.max(0.35, Math.min(1.48, targetPhi - (e.clientY - ly) * 0.006));
        lx = e.clientX; ly = e.clientY;
      });
      dom.addEventListener('pointerup', () => { dragging = false; });
      dom.addEventListener('pointercancel', () => { dragging = false; });
      dom.addEventListener('wheel', (e) => {
        e.preventDefault();
        targetRadius = Math.max(4.0, Math.min(10.0, targetRadius + e.deltaY * 0.004));
      }, { passive: false });

      window.addEventListener('resize', handleResize);
      updateStudioTheme(document.documentElement.getAttribute('data-theme') === 'dark');
      animate();
    }

    function handleResize() {
      const c = document.getElementById('stageContainer');
      if (!renderer || !camera || !c || c.clientWidth === 0 || c.clientHeight === 0) return;
      camera.aspect = c.clientWidth / c.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(c.clientWidth, c.clientHeight);
    }

    function animate() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(animate);
      if (autoSpin && !dragging) targetTheta += 0.0034;
      currTheta += (targetTheta - currTheta) * 0.08;
      currPhi += (targetPhi - currPhi) * 0.08;
      currRadius += (targetRadius - currRadius) * 0.08;
      camera.position.set(
        currRadius * Math.sin(currPhi) * Math.cos(currTheta),
        currRadius * Math.cos(currPhi) + 0.54,
        currRadius * Math.sin(currPhi) * Math.sin(currTheta)
      );
      camera.lookAt(0, 0.58, 0);
      const hudEl = document.getElementById('hudAngle');
      if (hudEl) {
        const deg = (((currTheta * 180) / Math.PI) % 360 + 360) % 360;
        hudEl.textContent = `${Math.round(deg)}°`;
      }
      renderer.render(scene, camera);
    }

    function setPaint(id) {
      const p = PAINTS.find((x) => x.id === id);
      if (!p) return;
      activePaint = p;
      renderSwatches();
      if (!isLoadedGLB && bodyMat) {
        bodyMat.color.set(p.hex);
        bodyMat.metalness = p.metalness;
        bodyMat.roughness = p.roughness;
      } else if (isLoadedGLB && modelRoot) {
        modelRoot.traverse((obj) => {
          if (obj.isMesh && obj.material && /body|paint|car/i.test(obj.name + ' ' + (obj.material.name || ''))) {
            obj.material.color.set(p.hex);
          }
        });
      }
    }

    document.getElementById('glbInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!window.THREE || !THREE.GLTFLoader) {
        showToast('GLTFLoader unavailable');
        return;
      }
      const url = URL.createObjectURL(file);
      const loader = new THREE.GLTFLoader();
      loader.load(
        url,
        (gltf) => {
          while (modelRoot.children.length) modelRoot.remove(modelRoot.children[0]);
          const obj = gltf.scene;
          const box = new THREE.Box3().setFromObject(obj);
          const size = box.getSize(new THREE.Vector3());
          const scale = 4.7 / (Math.max(size.x, size.y, size.z) || 1);
          obj.scale.setScalar(scale);
          box.setFromObject(obj);
          const center = box.getCenter(new THREE.Vector3());
          obj.position.set(-center.x, -box.min.y, -center.z);
          modelRoot.add(obj);
          isLoadedGLB = true;
          document.getElementById('modelSourceNote').textContent = `Loaded real 3D model: ${file.name}`;
          showToast(`Loaded ${file.name}`);
          URL.revokeObjectURL(url);
        },
        undefined,
        () => {
          showToast('Could not parse this .glb/.gltf file');
          URL.revokeObjectURL(url);
        }
      );
    });

    document.querySelectorAll('#cameraPresets [data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const map = {
          hero: { t: 0.68, p: 1.24, r: 6.0 },
          front: { t: 0.0, p: 1.38, r: 5.6 },
          side: { t: Math.PI / 2, p: 1.38, r: 6.3 },
          rear: { t: Math.PI - 0.16, p: 1.30, r: 5.8 },
          top: { t: 0.68, p: 0.42, r: 6.8 },
        };
        const c = map[btn.dataset.preset];
        if (!c) return;
        targetTheta = c.t; targetPhi = c.p; targetRadius = c.r;
        document.querySelectorAll('#cameraPresets [data-preset]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    document.getElementById('toggleStripesBtn').addEventListener('click', (e) => {
      stripesOn = !stripesOn;
      if (stripeGroup) stripeGroup.visible = stripesOn;
      e.currentTarget.classList.toggle('active', stripesOn);
    });

    document.getElementById('toggleLightsBtn').addEventListener('click', (e) => {
      lightsOn = !lightsOn;
      if (hlMat) hlMat.emissiveIntensity = lightsOn ? 1.9 : 0.0;
      if (tlMat) tlMat.emissiveIntensity = lightsOn ? 1.65 : 0.15;
      hlPools.forEach((l) => { l.intensity = lightsOn ? 0.8 : 0; });
      e.currentTarget.classList.toggle('active', lightsOn);
    });

    document.getElementById('toggleSpinBtn').addEventListener('click', (e) => {
      autoSpin = !autoSpin;
      e.currentTarget.classList.toggle('active', autoSpin);
    });
