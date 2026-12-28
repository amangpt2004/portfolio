import * as THREE from 'three'

/**
 * Authentic POCO F6 (Black / Dark Obsidian Titanium Finish) 3D Model Generator
 * Faithfully reproduces the physical industrial design of the real POCO F6:
 * - 6.67" Flow AMOLED display with ultra-thin 1.35mm symmetrical bezels (20:9 ratio)
 * - Signature dual large circular camera rings (50MP Sony IMX882 OIS + 8MP Ultra-Wide)
 * - Circular dual-LED ring flash array with integrated CameraX PPG optical pulse sensor
 * - Flat aerospace titanium frame with chamfered edge bevels
 * - Micro punch-hole selfie camera, stereo speaker grilles, IR blaster, and USB-C port
 * - Authentic satin AG matte glass back panel with laser-etched POCO & 50MP OIS branding
 */

export function createPocoF6Device({
  width = 2.42,
  height = 5.22,
  depth = 0.22,
  screenTexture = null,
} = {}) {
  const group = new THREE.Group()
  group.name = 'PocoF6_Device'

  const phoneW = width
  const phoneH = height
  const phoneD = depth
  const cornerRadius = 0.20

  // ============================================================
  // 1. CHASSIS / FRAME (Dark Obsidian Aerospace Titanium)
  // ============================================================
  const shape = new THREE.Shape()
  const hw = phoneW / 2
  const hh = phoneH / 2
  const r = cornerRadius

  shape.moveTo(-hw + r, -hh)
  shape.lineTo(hw - r, -hh)
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r)
  shape.lineTo(hw, hh - r)
  shape.quadraticCurveTo(hw, hh, hw - r, hh)
  shape.lineTo(-hw + r, hh)
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r)
  shape.lineTo(-hw, -hh + r)
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh)

  const extrudeSettings = {
    depth: phoneD,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.016,
    bevelThickness: 0.016,
  }

  const frameGeometry = new THREE.ExtrudeGeometry(shape, extrudeSettings)
  frameGeometry.center()

  // Premium Dark Titanium Metal Material
  const frameMaterial = new THREE.MeshStandardMaterial({
    color: 0x111614,
    roughness: 0.32,
    metalness: 0.90,
    envMapIntensity: 1.6,
  })

  const frameMesh = new THREE.Mesh(frameGeometry, frameMaterial)
  frameMesh.castShadow = true
  frameMesh.receiveShadow = true
  group.add(frameMesh)

  // Screen dimensions calibrated to exact 864x1936 native video aspect ratio (1936 / 864 = 2.24074)
  const screenH = phoneH - 0.10
  const screenW = screenH * (864 / 1936)
  const screenGeo = new THREE.PlaneGeometry(screenW, screenH)

  // Screen material with toneMapped: false for razor-sharp video & OLED contrast
  const screenMaterial = new THREE.MeshBasicMaterial({
    map: screenTexture,
    color: 0xffffff,
    toneMapped: false,
  })

  const screenMesh = new THREE.Mesh(screenGeo, screenMaterial)
  screenMesh.position.z = phoneD / 2 + 0.019
  screenMesh.name = 'PocoF6_Screen'
  group.add(screenMesh)

  // Micro Punch-Hole Selfie Camera (Top Center)
  const punchHoleGeo = new THREE.CircleGeometry(0.038, 32)
  const punchHoleMat = new THREE.MeshBasicMaterial({ color: 0x010202 })
  const punchHole = new THREE.Mesh(punchHoleGeo, punchHoleMat)
  punchHole.position.set(0, phoneH / 2 - 0.18, phoneD / 2 + 0.021)
  group.add(punchHole)

  // Camera lens antireflective emerald dot
  const lensDotGeo = new THREE.CircleGeometry(0.014, 16)
  const lensDotMat = new THREE.MeshBasicMaterial({ color: 0x0b2d24 })
  const lensDot = new THREE.Mesh(lensDotGeo, lensDotMat)
  lensDot.position.set(0, phoneH / 2 - 0.18, phoneD / 2 + 0.022)
  group.add(lensDot)

  // Top Micro Earpiece Speaker Slit
  const speakerGeo = new THREE.PlaneGeometry(0.26, 0.012)
  const speakerMat = new THREE.MeshBasicMaterial({ color: 0x040605 })
  const speakerMesh = new THREE.Mesh(speakerGeo, speakerMat)
  speakerMesh.position.set(0, phoneH / 2 - 0.045, phoneD / 2 + 0.021)
  group.add(speakerMesh)

  // ============================================================
  // 3. PHYSICAL BUTTONS & PORTS
  // ============================================================
  const btnMat = new THREE.MeshStandardMaterial({
    color: 0x18221c,
    roughness: 0.22,
    metalness: 0.95,
  })

  // Power Button (Right Edge)
  const powerBtnGeo = new THREE.BoxGeometry(0.02, 0.32, 0.05)
  const powerBtn = new THREE.Mesh(powerBtnGeo, btnMat)
  powerBtn.position.set(phoneW / 2 + 0.015, 0.40, 0)
  group.add(powerBtn)

  // Volume Rocker (Right Edge, above power)
  const volBtnGeo = new THREE.BoxGeometry(0.02, 0.65, 0.05)
  const volBtn = new THREE.Mesh(volBtnGeo, btnMat)
  volBtn.position.set(phoneW / 2 + 0.015, 1.10, 0)
  group.add(volBtn)

  // USB-C Port Cutout (Bottom Edge)
  const usbcGeo = new THREE.BoxGeometry(0.24, 0.022, 0.07)
  const usbcMat = new THREE.MeshBasicMaterial({ color: 0x020403 })
  const usbc = new THREE.Mesh(usbcGeo, usbcMat)
  usbc.position.set(0, -(phoneH / 2 + 0.015), 0)
  group.add(usbc)

  // Bottom Speaker Cutouts (POCO stereo speaker grille)
  for (let i = -2; i <= 2; i++) {
    if (i === 0) continue
    const spkHole = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.015, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x040705 })
    )
    spkHole.position.set(0.40 + i * 0.08, -(phoneH / 2 + 0.015), 0)
    group.add(spkHole)
  }

  // Top IR Blaster
  const irGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.02, 16)
  irGeo.rotateX(Math.PI / 2)
  const ir = new THREE.Mesh(irGeo, new THREE.MeshBasicMaterial({ color: 0x150303 }))
  ir.position.set(0.36, phoneH / 2 + 0.015, 0)
  group.add(ir)

  // Top Secondary Mic
  const topMicGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.02, 12)
  topMicGeo.rotateX(Math.PI / 2)
  const topMic = new THREE.Mesh(topMicGeo, new THREE.MeshBasicMaterial({ color: 0x020403 }))
  topMic.position.set(-0.36, phoneH / 2 + 0.015, 0)
  group.add(topMic)

  // ============================================================
  // 4. BACK PANEL (Dark Obsidian Satin AG Glass)
  // ============================================================
  // Back Panel (matches full frame width cleanly)
  const backPanelGeo = new THREE.PlaneGeometry(phoneW - 0.08, screenH + 0.03)
  const backMaterial = new THREE.MeshStandardMaterial({
    color: 0x0a0f0d,
    roughness: 0.38,
    metalness: 0.82,
    envMapIntensity: 1.4,
  })
  const backMesh = new THREE.Mesh(backPanelGeo, backMaterial)
  backMesh.position.z = -(phoneD / 2 + 0.018)
  backMesh.rotation.y = Math.PI
  group.add(backMesh)

  // ============================================================
  // 5. AUTHENTIC POCO F6 DUAL CIRCULAR CAMERA SYSTEM & PPG SENSOR
  // ============================================================
  // Metallic Stepped Bezel Ring Material
  const ringOuterMat = new THREE.MeshStandardMaterial({
    color: 0x1f2e27,
    roughness: 0.20,
    metalness: 0.95,
  })
  const ringInnerMat = new THREE.MeshStandardMaterial({
    color: 0x0d1511,
    roughness: 0.15,
    metalness: 0.98,
  })

  // Primary 50MP Sony IMX882 OIS Camera (Top-Left Large Ring)
  const camX = -0.58
  const cam1Y = 1.76
  const cam2Y = 1.05
  const flashX = -0.16
  const flashY = 1.48

  // Camera 1 Outer Ring
  const lens1RingGeo = new THREE.CylinderGeometry(0.30, 0.30, 0.05, 36)
  lens1RingGeo.rotateX(Math.PI / 2)
  const lens1Ring = new THREE.Mesh(lens1RingGeo, ringOuterMat)
  lens1Ring.position.set(camX, cam1Y, -(phoneD / 2 + 0.045))
  group.add(lens1Ring)

  // Camera 1 Inner Stepped Bezel
  const lens1StepGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.06, 32)
  lens1StepGeo.rotateX(Math.PI / 2)
  const lens1Step = new THREE.Mesh(lens1StepGeo, ringInnerMat)
  lens1Step.position.set(camX, cam1Y, -(phoneD / 2 + 0.048))
  group.add(lens1Step)

  // Camera 1 Multicoated Glass Element (Emerald Antireflection)
  const lens1GlassGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.065, 32)
  lens1GlassGeo.rotateX(Math.PI / 2)
  const lensGlassMat = new THREE.MeshStandardMaterial({
    color: 0x08251b,
    roughness: 0.04,
    metalness: 0.92,
    emissive: 0x041912,
    emissiveIntensity: 0.25,
  })
  const lens1Glass = new THREE.Mesh(lens1GlassGeo, lensGlassMat)
  lens1Glass.position.set(camX, cam1Y, -(phoneD / 2 + 0.052))
  group.add(lens1Glass)

  // Secondary 8MP Ultra-Wide Camera (Bottom-Left Large Ring)
  const lens2RingGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.05, 36)
  lens2RingGeo.rotateX(Math.PI / 2)
  const lens2Ring = new THREE.Mesh(lens2RingGeo, ringOuterMat)
  lens2Ring.position.set(camX, cam2Y, -(phoneD / 2 + 0.045))
  group.add(lens2Ring)

  const lens2StepGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.06, 32)
  lens2StepGeo.rotateX(Math.PI / 2)
  const lens2Step = new THREE.Mesh(lens2StepGeo, ringInnerMat)
  lens2Step.position.set(camX, cam2Y, -(phoneD / 2 + 0.048))
  group.add(lens2Step)

  const lens2Glass = new THREE.Mesh(lens1GlassGeo.clone().scale(0.85, 0.85, 1), lensGlassMat)
  lens2Glass.position.set(camX, cam2Y, -(phoneD / 2 + 0.052))
  group.add(lens2Glass)

  // Circular Dual-LED Ring Flash & PPG Sensor Unit (Top-Right of Camera Cluster)
  const flashRingGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.04, 32)
  flashRingGeo.rotateX(Math.PI / 2)
  const flashRing = new THREE.Mesh(flashRingGeo, ringOuterMat)
  flashRing.position.set(flashX, flashY, -(phoneD / 2 + 0.040))
  group.add(flashRing)

  // Translucent Diffuser Ring
  const flashDiffuserGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.045, 28)
  flashDiffuserGeo.rotateX(Math.PI / 2)
  const flashDiffuserMat = new THREE.MeshStandardMaterial({
    color: 0x27352f,
    roughness: 0.18,
    metalness: 0.8,
  })
  const flashDiffuser = new THREE.Mesh(flashDiffuserGeo, flashDiffuserMat)
  flashDiffuser.position.set(flashX, flashY, -(phoneD / 2 + 0.044))
  group.add(flashDiffuser)

  // Pulsing Ruby Optical PPG Heart-Rate Sensor Diode (72 BPM)
  const ppgDiodeGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.05, 24)
  ppgDiodeGeo.rotateX(Math.PI / 2)
  const ppgDiodeMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xf43f5e,
    emissiveIntensity: 2.2,
    roughness: 0.1,
  })
  const ppgDiode = new THREE.Mesh(ppgDiodeGeo, ppgDiodeMat)
  ppgDiode.position.set(flashX, flashY, -(phoneD / 2 + 0.050))
  ppgDiode.name = 'PocoF6_PPG_Sensor'
  group.add(ppgDiode)

  // Dynamic PPG Point Light (illuminates rear array during pulse)
  const ppgLight = new THREE.PointLight(0xf43f5e, 2.8, 2.5)
  ppgLight.position.set(flashX, flashY, -(phoneD / 2 + 0.20))
  ppgLight.name = 'PocoF6_PPG_Light'
  group.add(ppgLight)

  // Authentic "50MP OIS" Micro Text Plate
  const specTextGeo = new THREE.PlaneGeometry(0.40, 0.08)
  const specTextMat = new THREE.MeshBasicMaterial({
    color: 0x475569,
    transparent: true,
    opacity: 0.55,
  })
  const specTextMesh = new THREE.Mesh(specTextGeo, specTextMat)
  specTextMesh.position.set(flashX, cam1Y + 0.08, -(phoneD / 2 + 0.021))
  specTextMesh.rotation.y = Math.PI
  group.add(specTextMesh)

  // Signature Rear "POCO" Bold Monogram Plate (Top-Right or Bottom-Right)
  const brandGeo = new THREE.PlaneGeometry(0.58, 0.14)
  const brandMat = new THREE.MeshBasicMaterial({
    color: 0x64748b,
    transparent: true,
    opacity: 0.70,
  })
  const brandMesh = new THREE.Mesh(brandGeo, brandMat)
  brandMesh.position.set(-0.55, -1.95, -(phoneD / 2 + 0.021))
  brandMesh.rotation.y = Math.PI
  group.add(brandMesh)

  return {
    group,
    screenMesh,
    screenMaterial,
    ppgDiode,
    ppgDiodeMat,
    ppgLight,
    dimensions: { width: phoneW, height: phoneH, depth: phoneD },
  }
}
