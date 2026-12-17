// ===== REFERENSI ELEMEN DOM =====
const inputGambarA = document.getElementById("inputGambarA");
const inputGambarB = document.getElementById("inputGambarB");
const groupUploadB = document.getElementById("groupUploadB");
const labelUploadB = document.getElementById("labelUploadB");

const kategoriSelect = document.getElementById("kategoriSelect");
const fiturSelect = document.getElementById("fiturSelect");

const paramArithSource = document.getElementById("paramArithSource");
const arithSourceSelect = document.getElementById("arithSourceSelect");
const paramArithScalar = document.getElementById("paramArithScalar");
const arithConstInput = document.getElementById("arithConstInput");
const paramAbsDiff = document.getElementById("paramAbsDiff");
const absDiffCheck = document.getElementById("absDiffCheck");

const paramChannelView = document.getElementById("paramChannelView");
const channelViewSelect = document.getElementById("channelViewSelect");
const labelChannelView = document.getElementById("labelChannelView");

const paramThreshold = document.getElementById("paramThreshold");
const thresholdSlider = document.getElementById("thresholdSlider");
const thresholdVal = document.getElementById("thresholdVal");

const paramBrightness = document.getElementById("paramBrightness");
const brightnessSlider = document.getElementById("brightnessSlider");
const brightnessVal = document.getElementById("brightnessVal");

const paramContrast = document.getElementById("paramContrast");
const contrastSlider = document.getElementById("contrastSlider");
const contrastVal = document.getElementById("contrastVal");

const paramAdaptive = document.getElementById("paramAdaptive");
const blockSizeSelect = document.getElementById("blockSizeSelect");
const adaptiveCSlider = document.getElementById("adaptiveCSlider");
const adaptiveCVal = document.getElementById("adaptiveCVal");

const paramTranslate = document.getElementById("paramTranslate");
const dxSlider = document.getElementById("dxSlider");
const dxVal = document.getElementById("dxVal");
const dySlider = document.getElementById("dySlider");
const dyVal = document.getElementById("dyVal");

const paramRotate = document.getElementById("paramRotate");
const rotateSlider = document.getElementById("rotateSlider");
const rotateVal = document.getElementById("rotateVal");

const paramScale = document.getElementById("paramScale");
const scaleXSlider = document.getElementById("scaleXSlider");
const scaleXVal = document.getElementById("scaleXVal");
const scaleYSlider = document.getElementById("scaleYSlider");
const scaleYVal = document.getElementById("scaleYVal");

const paramFlip = document.getElementById("paramFlip");
const flipSelect = document.getElementById("flipSelect");

const paramEdge = document.getElementById("paramEdge");
const edgeMethod1 = document.getElementById("edgeMethod1");
const edgeMethod2 = document.getElementById("edgeMethod2");
const groupEdgeMethod2 = document.getElementById("groupEdgeMethod2");
const edgeOutputMode = document.getElementById("edgeOutputMode");
const edgeCompareCheck = document.getElementById("edgeCompareCheck");
const groupEdgeInvert = document.getElementById("groupEdgeInvert");
const edgeInvertCheck = document.getElementById("edgeInvertCheck");

const btnProses = document.getElementById("btnProses");
const btnReset = document.getElementById("btnReset");
const btnDownload1 = document.getElementById("btnDownload1");
const btnDownload2 = document.getElementById("btnDownload2");

const canvasAsli = document.getElementById("canvasAsli");
const canvasHasil1 = document.getElementById("canvasHasil1");
const canvasHasil2 = document.getElementById("canvasHasil2");
const canvasCard2 = document.getElementById("canvasCard2");
const canvasHistogram = document.getElementById("canvasHistogram");

const ctxAsli = canvasAsli.getContext("2d");
const ctxHasil1 = canvasHasil1.getContext("2d");
const ctxHasil2 = canvasHasil2.getContext("2d");
const ctxHist = canvasHistogram.getContext("2d");

const infoCitraA = document.getElementById("infoCitraA");
const labelHasil1 = document.getElementById("labelHasil1");
const infoStatus1 = document.getElementById("infoStatus1");
const labelHasil2 = document.getElementById("labelHasil2");
const infoStatus2 = document.getElementById("infoStatus2");
const infoTeknis = document.getElementById("infoTeknis");
const labelHistogram = document.getElementById("labelHistogram");
const infoHistogram = document.getElementById("infoHistogram");

// ===== STATE APLIKASI =====
const MAX_DIM = 520;
let imgDataA = null;
let imgDataB = null;
let rawImgB = null;

// ===== DAFTAR FITUR PER KATEGORI =====
const FITUR_MAP = {
  konversi: [
    { value: "grayscale", label: "RGB ke Grayscale (Luminance)" },
    { value: "biner", label: "RGB ke Biner (Thresholding)" },
    { value: "hsv", label: "RGB ke HSV" },
    { value: "ycbcr", label: "RGB ke YCbCr (BT.601)" }
  ],
  piksel: [
    { value: "arith_add", label: "Aritmetika: Penjumlahan Citra (A + B / k)" },
    { value: "arith_sub", label: "Aritmetika: Pengurangan Citra (A − B / k)" },
    { value: "arith_mul", label: "Aritmetika: Perkalian Citra (A × B / k)" },
    { value: "arith_div", label: "Aritmetika: Pembagian Citra (A ÷ B / k)" },
    { value: "logic_and", label: "Logika Biner: AND (A ∧ B)" },
    { value: "logic_or", label: "Logika Biner: OR (A ∨ B)" },
    { value: "logic_not", label: "Logika Biner: NOT (¬A)" },
    { value: "logic_xor", label: "Logika Biner: XOR (A ⊕ B)" },
    { value: "int_brightness", label: "Intensitas: Brightness" },
    { value: "int_contrast", label: "Intensitas: Contrast" },
    { value: "int_negative", label: "Intensitas: Image Negative" },
    { value: "thresh_global", label: "Ambang: Global Thresholding" },
    { value: "thresh_adaptive", label: "Ambang: Adaptive Thresholding (Mean Lokal)" }
  ],
  histogram: [
    { value: "hist_gray", label: "Analisis: Histogram Grayscale" },
    { value: "hist_rgb", label: "Analisis: Histogram RGB" },
    { value: "hist_norm", label: "Analisis: Histogram Normalisasi p(rₖ)" },
    { value: "hist_stretch", label: "Pengolahan: Histogram Stretching" },
    { value: "hist_match", label: "Pengolahan: Histogram Matching (Specification)" }
  ],
  geometri: [
    { value: "geo_translate", label: "Translasi (dx, dy)" },
    { value: "geo_rotate", label: "Rotasi (Interpolasi Bilinear)" },
    { value: "geo_scale", label: "Scaling / Skala (Interpolasi Bilinear)" },
    { value: "geo_flip", label: "Flipping (Horizontal / Vertikal)" }
  ],
  tepi: [
    { value: "edge_compare", label: "Pelacakan Tepi: Sobel, Prewitt & Roberts Cross" }
  ]
};

// ===== KERNEL DETEKSI TEPI =====
const SOBEL_X = [
  [-1, 0, 1],
  [-2, 0, 2],
  [-1, 0, 1]
];
const SOBEL_Y = [
  [-1, -2, -1],
  [0, 0, 0],
  [1, 2, 1]
];
const PREWITT_X = [
  [-1, 0, 1],
  [-1, 0, 1],
  [-1, 0, 1]
];
const PREWITT_Y = [
  [-1, -1, -1],
  [0, 0, 0],
  [1, 1, 1]
];
const ROBERTS_X = [
  [1, 0],
  [0, -1]
];
const ROBERTS_Y = [
  [0, 1],
  [-1, 0]
];

// ===== UTILITAS DASAR =====
function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function formatMatrix(mat) {
  return mat.map((r) => "[ " + r.map((n) => String(n).padStart(2, " ")).join("  ") + " ]").join("\n");
}

function createOutImageData(width, height) {
  return ctxHasil1.createImageData(width, height);
}

function toGrayArray(imageData) {
  const { width, height, data } = imageData;
  const gray = new Float32Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const idx = i * 4;
    gray[i] = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
  }
  return gray;
}

function getGrayClamped(gray, width, height, x, y) {
  const cx = clamp(x, 0, width - 1);
  const cy = clamp(y, 0, height - 1);
  return gray[cy * width + cx];
}

function grayArrayToImageData(grayArr, width, height) {
  const out = createOutImageData(width, height);
  const dst = out.data;
  for (let i = 0; i < grayArr.length; i++) {
    const v = clamp(Math.round(grayArr[i]), 0, 255);
    const idx = i * 4;
    dst[idx] = v;
    dst[idx + 1] = v;
    dst[idx + 2] = v;
    dst[idx + 3] = 255;
  }
  return out;
}

function cloneImageData(src) {
  const out = createOutImageData(src.width, src.height);
  out.data.set(src.data);
  return out;
}

function rebuildImageDataB() {
  if (!rawImgB || !imgDataA) {
    imgDataB = null;
    return;
  }
  const off = document.createElement("canvas");
  off.width = imgDataA.width;
  off.height = imgDataA.height;
  const ctxOff = off.getContext("2d");
  ctxOff.drawImage(rawImgB, 0, 0, imgDataA.width, imgDataA.height);
  imgDataB = ctxOff.getImageData(0, 0, imgDataA.width, imgDataA.height);
}

// ===== 1. KONVERSI WARNA =====
function convertToHSV(imageData, viewMode) {
  const { width, height, data } = imageData;
  const out = createOutImageData(width, height);
  const dst = out.data;
  let sumH = 0, sumS = 0, sumV = 0;
  const total = width * height;

  for (let i = 0; i < total; i++) {
    const idx = i * 4;
    const r = data[idx] / 255;
    const g = data[idx + 1] / 255;
    const b = data[idx + 2] / 255;
    const cMax = Math.max(r, g, b);
    const cMin = Math.min(r, g, b);
    const delta = cMax - cMin;

    let h = 0;
    if (delta !== 0) {
      if (cMax === r) h = 60 * (((g - b) / delta) % 6);
      else if (cMax === g) h = 60 * ((b - r) / delta + 2);
      else h = 60 * ((r - g) / delta + 4);
      if (h < 0) h += 360;
    }
    const s = cMax === 0 ? 0 : delta / cMax;
    const v = cMax;

    sumH += h;
    sumS += s * 100;
    sumV += v * 100;

    const h255 = clamp(Math.round((h / 360) * 255), 0, 255);
    const s255 = clamp(Math.round(s * 255), 0, 255);
    const v255 = clamp(Math.round(v * 255), 0, 255);

    if (viewMode === "c1") {
      dst[idx] = dst[idx + 1] = dst[idx + 2] = h255;
    } else if (viewMode === "c2") {
      dst[idx] = dst[idx + 1] = dst[idx + 2] = s255;
    } else if (viewMode === "c3") {
      dst[idx] = dst[idx + 1] = dst[idx + 2] = v255;
    } else {
      dst[idx] = h255;
      dst[idx + 1] = s255;
      dst[idx + 2] = v255;
    }
    dst[idx + 3] = 255;
  }

  return {
    imageData: out,
    stats: `Rata-rata H: ${(sumH / total).toFixed(1)}° | S: ${(sumS / total).toFixed(1)}% | V: ${(sumV / total).toFixed(1)}%`
  };
}

function convertToYCbCr(imageData, viewMode) {
  const { width, height, data } = imageData;
  const out = createOutImageData(width, height);
  const dst = out.data;
  let sumY = 0, sumCb = 0, sumCr = 0;
  const total = width * height;

  for (let i = 0; i < total; i++) {
    const idx = i * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];

    const y = clamp(Math.round(0.299 * r + 0.587 * g + 0.114 * b), 0, 255);
    const cb = clamp(Math.round(128 - 0.168736 * r - 0.331264 * g + 0.5 * b), 0, 255);
    const cr = clamp(Math.round(128 + 0.5 * r - 0.418688 * g - 0.081312 * b), 0, 255);

    sumY += y;
    sumCb += cb;
    sumCr += cr;

    if (viewMode === "c1") {
      dst[idx] = dst[idx + 1] = dst[idx + 2] = y;
    } else if (viewMode === "c2") {
      dst[idx] = dst[idx + 1] = dst[idx + 2] = cb;
    } else if (viewMode === "c3") {
      dst[idx] = dst[idx + 1] = dst[idx + 2] = cr;
    } else {
      dst[idx] = y;
      dst[idx + 1] = cb;
      dst[idx + 2] = cr;
    }
    dst[idx + 3] = 255;
  }

  return {
    imageData: out,
    stats: `Rata-rata Y: ${(sumY / total).toFixed(1)} | Cb: ${(sumCb / total).toFixed(1)} | Cr: ${(sumCr / total).toFixed(1)}`
  };
}

// ===== 2. OPERASI PIKSEL =====
function applyArithmetic(srcA, srcB, op, useScalar, k, useAbsDiff) {
  const { width, height, data: dA } = srcA;
  const out = createOutImageData(width, height);
  const dst = out.data;
  const dB = srcB ? srcB.data : null;

  for (let i = 0; i < dA.length; i += 4) {
    for (let c = 0; c < 3; c++) {
      const a = dA[i + c];
      const b = useScalar ? k : dB[i + c];
      let val = a;

      if (op === "arith_add") {
        val = a + b;
      } else if (op === "arith_sub") {
        val = !useScalar && useAbsDiff ? Math.abs(a - b) : a - b;
      } else if (op === "arith_mul") {
        val = useScalar ? a * b : (a * b) / 255;
      } else if (op === "arith_div") {
        if (useScalar) {
          const safeK = Math.abs(b) < 0.0001 ? 0.0001 : b;
          val = a / safeK;
        } else {
          val = (a / Math.max(b, 1)) * 255;
        }
      }

      dst[i + c] = clamp(Math.round(val), 0, 255);
    }
    dst[i + 3] = 255;
  }

  return out;
}

function applyLogic(srcA, srcB, op, threshold) {
  const { width, height } = srcA;
  const gA = toGrayArray(srcA);
  const gB = srcB ? toGrayArray(srcB) : null;
  const outArr = new Float32Array(width * height);

  for (let i = 0; i < outArr.length; i++) {
    const a = gA[i] >= threshold ? 1 : 0;
    let res = 0;
    if (op === "logic_not") {
      res = a === 1 ? 0 : 1;
    } else {
      const b = gB[i] >= threshold ? 1 : 0;
      if (op === "logic_and") res = a & b;
      else if (op === "logic_or") res = a | b;
      else if (op === "logic_xor") res = a ^ b;
    }
    outArr[i] = res === 1 ? 255 : 0;
  }

  return grayArrayToImageData(outArr, width, height);
}

function applyIntensity(src, mode, brightnessOffset, contrastFactor) {
  const { width, height, data } = src;
  const out = createOutImageData(width, height);
  const dst = out.data;

  for (let i = 0; i < data.length; i += 4) {
    for (let c = 0; c < 3; c++) {
      const p = data[i + c];
      let val = p;
      if (mode === "int_brightness") val = p + brightnessOffset;
      else if (mode === "int_contrast") val = contrastFactor * (p - 128) + 128;
      else if (mode === "int_negative") val = 255 - p;
      dst[i + c] = clamp(Math.round(val), 0, 255);
    }
    dst[i + 3] = 255;
  }
  return out;
}

function applyGlobalThreshold(grayArr, width, height, T) {
  const out = new Float32Array(grayArr.length);
  for (let i = 0; i < grayArr.length; i++) {
    out[i] = grayArr[i] >= T ? 255 : 0;
  }
  return grayArrayToImageData(out, width, height);
}

// Adaptive Thresholding (Mean Lokal) menggunakan Integral Image O(W*H)
function applyAdaptiveThreshold(grayArr, width, height, blockSize, C) {
  const intW = width + 1;
  const integral = new Float64Array(intW * (height + 1));

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      integral[(y + 1) * intW + (x + 1)] =
        grayArr[y * width + x] +
        integral[y * intW + (x + 1)] +
        integral[(y + 1) * intW + x] -
        integral[y * intW + x];
    }
  }

  const r = Math.floor(blockSize / 2);
  const out = new Float32Array(width * height);

  for (let y = 0; y < height; y++) {
    const y1 = Math.max(0, y - r);
    const y2 = Math.min(height - 1, y + r);
    for (let x = 0; x < width; x++) {
      const x1 = Math.max(0, x - r);
      const x2 = Math.min(width - 1, x + r);

      const sum =
        integral[(y2 + 1) * intW + (x2 + 1)] -
        integral[y1 * intW + (x2 + 1)] -
        integral[(y2 + 1) * intW + x1] +
        integral[y1 * intW + x1];
      const count = (x2 - x1 + 1) * (y2 - y1 + 1);
      const localMean = sum / count;

      out[y * width + x] = grayArr[y * width + x] >= localMean - C ? 255 : 0;
    }
  }

  return grayArrayToImageData(out, width, height);
}

// ===== 3. PENGOLAHAN HISTOGRAM =====
function contrastStretching(grayArr) {
  let minVal = 255;
  let maxVal = 0;
  for (let i = 0; i < grayArr.length; i++) {
    if (grayArr[i] < minVal) minVal = grayArr[i];
    if (grayArr[i] > maxVal) maxVal = grayArr[i];
  }

  const out = new Float32Array(grayArr.length);
  const range = maxVal - minVal;
  for (let i = 0; i < grayArr.length; i++) {
    out[i] = range <= 0 ? clamp(grayArr[i], 0, 255) : clamp(((grayArr[i] - minVal) / range) * 255, 0, 255);
  }
  return { data: out, minVal, maxVal };
}

function computeNormalizedCDF(grayArr) {
  const hist = new Uint32Array(256);
  const n = grayArr.length;
  for (let i = 0; i < n; i++) {
    hist[clamp(Math.round(grayArr[i]), 0, 255)]++;
  }
  const cdf = new Float64Array(256);
  let acc = 0;
  for (let k = 0; k < 256; k++) {
    acc += hist[k];
    cdf[k] = acc / n;
  }
  return cdf;
}

function histogramMatching(graySrc, grayRef) {
  const cdfSrc = computeNormalizedCDF(graySrc);
  const cdfRef = computeNormalizedCDF(grayRef);
  const lut = new Uint8Array(256);

  for (let r = 0; r < 256; r++) {
    let bestZ = 0;
    let minDiff = Infinity;
    for (let z = 0; z < 256; z++) {
      const diff = Math.abs(cdfRef[z] - cdfSrc[r]);
      if (diff < minDiff) {
        minDiff = diff;
        bestZ = z;
      }
    }
    lut[r] = bestZ;
  }

  const out = new Float32Array(graySrc.length);
  let sumSrc = 0, sumRef = 0, sumOut = 0;
  for (let i = 0; i < graySrc.length; i++) {
    const v = lut[clamp(Math.round(graySrc[i]), 0, 255)];
    out[i] = v;
    sumSrc += graySrc[i];
    sumRef += grayRef[i];
    sumOut += v;
  }
  return {
    data: out,
    meanSrc: sumSrc / graySrc.length,
    meanRef: sumRef / grayRef.length,
    meanOut: sumOut / out.length
  };
}

// ===== 4. TRANSFORMASI GEOMETRI =====
function sampleBilinear(src, sx, sy, dst, dstIdx) {
  const { width, height, data } = src;
  if (sx < 0 || sx > width - 1 || sy < 0 || sy > height - 1) {
    dst[dstIdx] = 0;
    dst[dstIdx + 1] = 0;
    dst[dstIdx + 2] = 0;
    dst[dstIdx + 3] = 255;
    return;
  }

  const x0 = Math.floor(sx);
  const y0 = Math.floor(sy);
  const x1 = Math.min(x0 + 1, width - 1);
  const y1 = Math.min(y0 + 1, height - 1);
  const fx = sx - x0;
  const fy = sy - y0;

  const i00 = (y0 * width + x0) * 4;
  const i10 = (y0 * width + x1) * 4;
  const i01 = (y1 * width + x0) * 4;
  const i11 = (y1 * width + x1) * 4;

  for (let c = 0; c < 3; c++) {
    const top = data[i00 + c] * (1 - fx) + data[i10 + c] * fx;
    const bot = data[i01 + c] * (1 - fx) + data[i11 + c] * fx;
    dst[dstIdx + c] = clamp(Math.round(top * (1 - fy) + bot * fy), 0, 255);
  }
  dst[dstIdx + 3] = 255;
}

function geoTranslate(src, dx, dy) {
  const { width, height } = src;
  const out = createOutImageData(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      sampleBilinear(src, x - dx, y - dy, out.data, (y * width + x) * 4);
    }
  }
  return out;
}

function geoRotate(src, angleDeg) {
  const { width, height } = src;
  const out = createOutImageData(width, height);
  const rad = (angleDeg * Math.PI) / 180;
  const cosT = Math.cos(rad);
  const sinT = Math.sin(rad);
  const cx = (width - 1) / 2;
  const cy = (height - 1) / 2;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const sx = dx * cosT + dy * sinT + cx;
      const sy = -dx * sinT + dy * cosT + cy;
      sampleBilinear(src, sx, sy, out.data, (y * width + x) * 4);
    }
  }
  return out;
}

function geoScale(src, scaleX, scaleY) {
  const outW = clamp(Math.round(src.width * scaleX), 10, 1144);
  const outH = clamp(Math.round(src.height * scaleY), 10, 1144);
  const out = createOutImageData(outW, outH);

  for (let y = 0; y < outH; y++) {
    const sy = clamp((y + 0.5) / scaleY - 0.5, 0, src.height - 1);
    for (let x = 0; x < outW; x++) {
      const sx = clamp((x + 0.5) / scaleX - 0.5, 0, src.width - 1);
      sampleBilinear(src, sx, sy, out.data, (y * outW + x) * 4);
    }
  }
  return out;
}

function geoFlip(src, mode) {
  const { width, height, data } = src;
  const out = createOutImageData(width, height);
  const dst = out.data;

  for (let y = 0; y < height; y++) {
    const sy = mode === "vertical" || mode === "both" ? height - 1 - y : y;
    for (let x = 0; x < width; x++) {
      const sx = mode === "horizontal" || mode === "both" ? width - 1 - x : x;
      const sIdx = (sy * width + sx) * 4;
      const dIdx = (y * width + x) * 4;
      dst[dIdx] = data[sIdx];
      dst[dIdx + 1] = data[sIdx + 1];
      dst[dIdx + 2] = data[sIdx + 2];
      dst[dIdx + 3] = 255;
    }
  }
  return out;
}

// ===== 5. PELACAKAN TEPI (FITUR PILIHAN NPM[9] = 4) =====
function runEdgeDetection(grayArr, width, height, method, threshold, outputMode, invertLineArt) {
  const t0 = performance.now();
  const total = width * height;
  const outArr = new Float32Array(total);
  let sumMag = 0;
  let maxMag = 0;
  let edgeCount = 0;

  if (method === "roberts") {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const p00 = getGrayClamped(grayArr, width, height, x, y);
        const p10 = getGrayClamped(grayArr, width, height, x + 1, y);
        const p01 = getGrayClamped(grayArr, width, height, x, y + 1);
        const p11 = getGrayClamped(grayArr, width, height, x + 1, y + 1);
        const gx = p00 - p11;
        const gy = p10 - p01;
        const mag = Math.sqrt(gx * gx + gy * gy);

        sumMag += mag;
        if (mag > maxMag) maxMag = mag;
        const isEdge = mag >= threshold;
        if (isEdge) edgeCount++;

        const idx = y * width + x;
        if (outputMode === "magnitude") {
          outArr[idx] = clamp(mag, 0, 255);
        } else {
          outArr[idx] = invertLineArt ? (isEdge ? 0 : 255) : (isEdge ? 255 : 0);
        }
      }
    }
  } else {
    const kxMat = method === "sobel" ? SOBEL_X : PREWITT_X;
    const kyMat = method === "sobel" ? SOBEL_Y : PREWITT_Y;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        let gx = 0;
        let gy = 0;
        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const p = getGrayClamped(grayArr, width, height, x + kx, y + ky);
            gx += p * kxMat[ky + 1][kx + 1];
            gy += p * kyMat[ky + 1][kx + 1];
          }
        }
        const mag = Math.sqrt(gx * gx + gy * gy);

        sumMag += mag;
        if (mag > maxMag) maxMag = mag;
        const isEdge = mag >= threshold;
        if (isEdge) edgeCount++;

        const idx = y * width + x;
        if (outputMode === "magnitude") {
          outArr[idx] = clamp(mag, 0, 255);
        } else {
          outArr[idx] = invertLineArt ? (isEdge ? 0 : 255) : (isEdge ? 255 : 0);
        }
      }
    }
  }

  const elapsedMs = performance.now() - t0;
  return {
    imageData: grayArrayToImageData(outArr, width, height),
    metrics: {
      method,
      edgeCount,
      edgePct: (edgeCount / total) * 100,
      meanMag: sumMag / total,
      maxMag,
      elapsedMs
    }
  };
}

// ===== RENDER HISTOGRAM (GRAYSCALE / RGB / NORMALISASI) =====
function renderHistogram(imageData, mode = "grayscale") {
  const { width, height, data } = imageData;
  const total = width * height;
  const w = canvasHistogram.width;
  const h = canvasHistogram.height;
  const padLeft = 40;
  const padTop = 10;
  const padBottom = 20;
  const plotW = 256;
  const plotH = h - padTop - padBottom;

  ctxHist.clearRect(0, 0, w, h);
  ctxHist.fillStyle = "#f8fafc";
  ctxHist.fillRect(0, 0, w, h);

  // Sumbu X dan Y
  ctxHist.strokeStyle = "#cbd5e1";
  ctxHist.lineWidth = 1;
  ctxHist.beginPath();
  ctxHist.moveTo(padLeft - 0.5, padTop);
  ctxHist.lineTo(padLeft - 0.5, h - padBottom + 0.5);
  ctxHist.lineTo(padLeft + plotW, h - padBottom + 0.5);
  ctxHist.stroke();

  if (mode === "rgb") {
    const hR = new Uint32Array(256);
    const hG = new Uint32Array(256);
    const hB = new Uint32Array(256);
    for (let i = 0; i < data.length; i += 4) {
      hR[data[i]]++;
      hG[data[i + 1]]++;
      hB[data[i + 2]]++;
    }
    const maxF = Math.max(...hR, ...hG, ...hB, 1);

    const drawPoly = (hist, fill) => {
      ctxHist.fillStyle = fill;
      ctxHist.beginPath();
      ctxHist.moveTo(padLeft, h - padBottom);
      for (let k = 0; k < 256; k++) {
        const y = h - padBottom - (hist[k] / maxF) * plotH;
        ctxHist.lineTo(padLeft + k, y);
      }
      ctxHist.lineTo(padLeft + 255, h - padBottom);
      ctxHist.closePath();
      ctxHist.fill();
    };

    drawPoly(hR, "rgba(220, 38, 38, 0.42)");
    drawPoly(hG, "rgba(22, 163, 74, 0.42)");
    drawPoly(hB, "rgba(37, 99, 235, 0.42)");

    ctxHist.fillStyle = "#475569";
    ctxHist.font = "9px sans-serif";
    ctxHist.textAlign = "right";
    ctxHist.fillText(String(maxF), padLeft - 4, padTop + 7);
    ctxHist.fillText("0", padLeft - 4, h - padBottom);

    labelHistogram.textContent = "Histogram RGB (Merah, Hijau, Biru)";
    infoHistogram.textContent = `Frekuensi puncak kanal RGB: ${maxF} piksel | Total piksel: ${total}`;
  } else {
    const hist = new Uint32Array(256);
    let minL = 255, maxL = 0, sumL = 0;
    for (let i = 0; i < total; i++) {
      const idx = i * 4;
      const lum = clamp(
        Math.round(0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]),
        0,
        255
      );
      hist[lum]++;
      if (lum < minL) minL = lum;
      if (lum > maxL) maxL = lum;
      sumL += lum;
    }

    const maxF = Math.max(...hist, 1);
    const maxP = maxF / total;
    ctxHist.fillStyle = mode === "normalized" ? "#0f766e" : "#1d4ed8";

    for (let k = 0; k < 256; k++) {
      if (hist[k] === 0) continue;
      const barH = Math.max(2, Math.round((hist[k] / maxF) * plotH));
      ctxHist.fillRect(padLeft + k, h - padBottom - barH, 1, barH);
    }

    ctxHist.fillStyle = "#475569";
    ctxHist.font = "9px sans-serif";
    ctxHist.textAlign = "right";
    if (mode === "normalized") {
      ctxHist.fillText(maxP.toFixed(4), padLeft - 4, padTop + 7);
      ctxHist.fillText("0.000", padLeft - 4, h - padBottom);

      let sumP = 0;
      for (let k = 0; k < 256; k++) sumP += hist[k] / total;
      labelHistogram.textContent = "Histogram Normalisasi p(rₖ) = nₖ / N";
      infoHistogram.textContent = `p_max: ${maxP.toFixed(4)} | Σp(rₖ): ${sumP.toFixed(4)} | Total N: ${total}`;
    } else {
      ctxHist.fillText(String(maxF), padLeft - 4, padTop + 7);
      ctxHist.fillText("0", padLeft - 4, h - padBottom);
      labelHistogram.textContent = "Histogram Intensitas Hasil (Grayscale)";
      infoHistogram.textContent = `Min: ${minL} | Max: ${maxL} | Rata-rata: ${(sumL / total).toFixed(1)} | Puncak: ${maxF} piksel`;
    }
  }

  // Label Sumbu X
  ctxHist.fillStyle = "#475569";
  ctxHist.font = "9px sans-serif";
  ctxHist.textAlign = "left";
  ctxHist.fillText("0", padLeft, h - 6);
  ctxHist.textAlign = "center";
  ctxHist.fillText("128", padLeft + 128, h - 6);
  ctxHist.textAlign = "right";
  ctxHist.fillText("255", padLeft + 255, h - 6);
}

// ===== MANAJEMEN UI DINAMIS =====
function populateFiturOptions() {
  const kat = kategoriSelect.value;
  const list = FITUR_MAP[kat];
  fiturSelect.innerHTML = "";
  list.forEach((item) => {
    const opt = document.createElement("option");
    opt.value = item.value;
    opt.textContent = item.label;
    fiturSelect.appendChild(opt);
  });
  syncParamsUI();
}

function populateChannelOptions(fitur) {
  channelViewSelect.innerHTML = "";
  const opts = fitur === "hsv"
    ? [
        { v: "all", t: "Gabungan HSV (H→R, S→G, V→B)" },
        { v: "c1", t: "Kanal H (Hue)" },
        { v: "c2", t: "Kanal S (Saturation)" },
        { v: "c3", t: "Kanal V (Value)" }
      ]
    : [
        { v: "all", t: "Gabungan YCbCr (Y→R, Cb→G, Cr→B)" },
        { v: "c1", t: "Kanal Y (Luminance)" },
        { v: "c2", t: "Kanal Cb (Chrominance Blue)" },
        { v: "c3", t: "Kanal Cr (Chrominance Red)" }
      ];
  opts.forEach((o) => {
    const el = document.createElement("option");
    el.value = o.v;
    el.textContent = o.t;
    channelViewSelect.appendChild(el);
  });
}

function hideAllParams() {
  [
    groupUploadB,
    paramArithSource,
    paramArithScalar,
    paramAbsDiff,
    paramChannelView,
    paramThreshold,
    paramBrightness,
    paramContrast,
    paramAdaptive,
    paramTranslate,
    paramRotate,
    paramScale,
    paramFlip,
    paramEdge
  ].forEach((el) => el.classList.add("hidden"));
}

function syncParamsUI() {
  const f = fiturSelect.value;
  hideAllParams();

  const isArith = f.startsWith("arith_");
  const isLogic2 = f === "logic_and" || f === "logic_or" || f === "logic_xor";
  const isEdge = f === "edge_compare";

  if (isArith) {
    paramArithSource.classList.remove("hidden");
    const useScalar = arithSourceSelect.value === "scalar";
    if (useScalar) {
      paramArithScalar.classList.remove("hidden");
      if (f === "arith_mul" || f === "arith_div") {
        if (Number(arithConstInput.value) > 10 || Number(arithConstInput.value) <= 0) {
          arithConstInput.value = "1.5";
        }
      } else if (Number(arithConstInput.value) < 5) {
        arithConstInput.value = "50";
      }
    } else {
      groupUploadB.classList.remove("hidden");
      labelUploadB.textContent = "Citra B (Operand Kedua: JPG / PNG)";
      if (f === "arith_sub") paramAbsDiff.classList.remove("hidden");
    }
  } else if (isLogic2) {
    groupUploadB.classList.remove("hidden");
    labelUploadB.textContent = "Citra B (Operand Logika: JPG / PNG)";
    paramThreshold.classList.remove("hidden");
  } else if (f === "logic_not" || f === "biner" || f === "thresh_global") {
    paramThreshold.classList.remove("hidden");
  } else if (f === "hsv" || f === "ycbcr") {
    paramChannelView.classList.remove("hidden");
    labelChannelView.textContent = f === "hsv" ? "Tampilan Kanal HSV" : "Tampilan Kanal YCbCr";
    populateChannelOptions(f);
  } else if (f === "int_brightness") {
    paramBrightness.classList.remove("hidden");
  } else if (f === "int_contrast") {
    paramContrast.classList.remove("hidden");
  } else if (f === "thresh_adaptive") {
    paramAdaptive.classList.remove("hidden");
  } else if (f === "hist_match") {
    groupUploadB.classList.remove("hidden");
    labelUploadB.textContent = "Citra B (Referensi Histogram)";
  } else if (f === "geo_translate") {
    paramTranslate.classList.remove("hidden");
  } else if (f === "geo_rotate") {
    paramRotate.classList.remove("hidden");
  } else if (f === "geo_scale") {
    paramScale.classList.remove("hidden");
  } else if (f === "geo_flip") {
    paramFlip.classList.remove("hidden");
  } else if (isEdge) {
    paramEdge.classList.remove("hidden");
    paramThreshold.classList.remove("hidden");
    thresholdSlider.value = "70";
    thresholdVal.textContent = "70";
    const comparing = edgeCompareCheck.checked;
    groupEdgeMethod2.classList.toggle("hidden", !comparing);
    groupEdgeInvert.classList.toggle("hidden", edgeOutputMode.value !== "binary");
  }

  // Sembunyikan card 2 kecuali sedang mode bandingkan tepi
  const showCard2 = isEdge && edgeCompareCheck.checked;
  canvasCard2.classList.toggle("hidden", !showCard2);
  btnDownload2.classList.toggle("hidden", !showCard2);
}

// ===== EKSEKUSI UTAMA =====
function prosesCitra() {
  if (!imgDataA) {
    alert("Silakan unggah Citra A terlebih dahulu.");
    return;
  }

  const f = fiturSelect.value;
  const w = imgDataA.width;
  const h = imgDataA.height;
  const grayA = toGrayArray(imgDataA);
  const T = Number(thresholdSlider.value);

  let out1 = null;
  let out2 = null;
  let histMode = "grayscale";
  let title1 = "Citra Hasil";
  let status1 = "Pemrosesan selesai.";
  let title2 = "Citra Hasil Pembanding";
  let status2 = "";
  let techText = "";

  // Reset dimensi canvas hasil ke ukuran Citra A (Scaling mengubah sendiri)
  canvasHasil1.width = w;
  canvasHasil1.height = h;
  canvasHasil2.width = w;
  canvasHasil2.height = h;

  const needImgB =
    (f.startsWith("arith_") && arithSourceSelect.value === "image") ||
    f === "logic_and" || f === "logic_or" || f === "logic_xor" ||
    f === "hist_match";

  if (needImgB && !imgDataB) {
    alert("Fitur ini membutuhkan Citra B. Silakan unggah Citra B terlebih dahulu.");
    return;
  }

  // --- KONVERSI WARNA ---
  if (f === "grayscale") {
    out1 = grayArrayToImageData(grayA, w, h);
    title1 = "Grayscale (Luminance)";
    status1 = "Konversi RGB ke Grayscale selesai.";
    techText = "Konversi Warna: RGB ke Grayscale\nRumus: Y = 0.299R + 0.587G + 0.114B";
  } else if (f === "biner") {
    out1 = applyGlobalThreshold(grayA, w, h, T);
    title1 = `Citra Biner (T = ${T})`;
    status1 = `Thresholding global diterapkan pada ambang ${T}.`;
    techText = `Konversi Warna: RGB ke Biner\nAturan: Gray >= ${T} -> 255 (Putih), Gray < ${T} -> 0 (Hitam)`;
  } else if (f === "hsv") {
    const ch = channelViewSelect.value || "all";
    const res = convertToHSV(imgDataA, ch);
    out1 = res.imageData;
    histMode = ch === "all" ? "rgb" : "grayscale";
    title1 = `Konversi HSV (${ch === "all" ? "Gabungan" : ch.toUpperCase()})`;
    status1 = "Konversi RGB ke HSV selesai.";
    techText = `Konversi Warna: RGB ke HSV\nRentang Asli: H ∈ [0°,360°), S,V ∈ [0,1] (diskalakan ke 0–255 untuk tampilan)\n${res.stats}`;
  } else if (f === "ycbcr") {
    const ch = channelViewSelect.value || "all";
    const res = convertToYCbCr(imgDataA, ch);
    out1 = res.imageData;
    histMode = ch === "all" ? "rgb" : "grayscale";
    title1 = `Konversi YCbCr (${ch === "all" ? "Gabungan" : ch.toUpperCase()})`;
    status1 = "Konversi RGB ke YCbCr (BT.601) selesai.";
    techText =
      "Konversi Warna: RGB ke YCbCr (ITU-R BT.601)\n" +
      "Y  = 0.299R + 0.587G + 0.114B\n" +
      "Cb = 128 - 0.168736R - 0.331264G + 0.5B\n" +
      "Cr = 128 + 0.5R - 0.418688G - 0.081312B\n" +
      res.stats;

  // --- OPERASI PIKSEL ---
  } else if (f.startsWith("arith_")) {
    const useScalar = arithSourceSelect.value === "scalar";
    const k = Number(arithConstInput.value) || 0;
    const useAbs = absDiffCheck.checked;
    out1 = applyArithmetic(imgDataA, imgDataB, f, useScalar, k, useAbs);
    histMode = "rgb";
    const opNames = {
      arith_add: "Penjumlahan",
      arith_sub: "Pengurangan",
      arith_mul: "Perkalian",
      arith_div: "Pembagian"
    };
    const opDesc = useScalar
      ? `Konstanta k = ${k}`
      : `Citra B (${w}×${h} px)`;
    title1 = `Aritmetika: ${opNames[f]}`;
    status1 = `${opNames[f]} Citra A dengan ${opDesc} selesai.`;
    let formula = "";
    if (f === "arith_add") formula = "O(x,y) = clamp(A + B, 0, 255)";
    if (f === "arith_sub") formula = useAbs && !useScalar ? "O(x,y) = |A - B|" : "O(x,y) = clamp(A - B, 0, 255)";
    if (f === "arith_mul") formula = useScalar ? "O(x,y) = clamp(A × k, 0, 255)" : "O(x,y) = clamp((A × B) / 255, 0, 255)";
    if (f === "arith_div") formula = useScalar ? "O(x,y) = clamp(A / k, 0, 255)" : "O(x,y) = clamp((A / max(B,1)) × 255, 0, 255)";
    techText = `Operasi Aritmetika: ${opNames[f]}\nOperand Kedua: ${opDesc}\nRumus: ${formula}`;
  } else if (f.startsWith("logic_")) {
    out1 = applyLogic(imgDataA, imgDataB, f, T);
    const lName = f.replace("logic_", "").toUpperCase();
    title1 = `Operasi Logika: ${lName}`;
    status1 = `Logika biner ${lName} selesai (T = ${T}).`;
    techText = `Operasi Logika Biner: ${lName}\nPra-binerisasi menggunakan Threshold T = ${T} (1 = 255, 0 = 0)`;
  } else if (f.startsWith("int_")) {
    const off = Number(brightnessSlider.value);
    const fac = Number(contrastSlider.value);
    out1 = applyIntensity(imgDataA, f, off, fac);
    histMode = "rgb";
    if (f === "int_brightness") {
      title1 = `Brightness (${off >= 0 ? "+" : ""}${off})`;
      status1 = `Kecerahan diubah sebesar ${off}.`;
      techText = `Operasi Intensitas: Brightness\nRumus: O = clamp(I + ${off}, 0, 255)`;
    } else if (f === "int_contrast") {
      title1 = `Contrast (${fac.toFixed(1)}×)`;
      status1 = `Kontras dikalikan faktor ${fac.toFixed(1)}×.`;
      techText = `Operasi Intensitas: Contrast\nRumus: O = clamp(${fac.toFixed(1)} × (I - 128) + 128, 0, 255)`;
    } else {
      title1 = "Image Negative";
      status1 = "Inversi negatif citra selesai.";
      techText = "Operasi Intensitas: Image Negative\nRumus: O = 255 - I (per kanal RGB)";
    }
  } else if (f === "thresh_global") {
    out1 = applyGlobalThreshold(grayA, w, h, T);
    title1 = `Global Thresholding (T = ${T})`;
    status1 = `Ambang batas global T = ${T} diterapkan.`;
    techText = `Operasi Ambang: Global Thresholding\nAturan: Gray >= ${T} -> 255, Gray < ${T} -> 0`;
  } else if (f === "thresh_adaptive") {
    const bs = Number(blockSizeSelect.value);
    const cVal = Number(adaptiveCSlider.value);
    out1 = applyAdaptiveThreshold(grayA, w, h, bs, cVal);
    title1 = `Adaptive Threshold (${bs}×${bs}, C=${cVal})`;
    status1 = `Ambang adaptif mean lokal ${bs}×${bs} selesai.`;
    techText =
      `Operasi Ambang: Adaptive Thresholding (Mean Lokal)\n` +
      `Jendela: ${bs}×${bs} piksel | Konstanta C: ${cVal}\n` +
      `Aturan: I(x,y) >= (mean_lokal(x,y) - C) -> 255, selainnya 0\n` +
      `Optimasi: Summed-Area Table (Integral Image) O(W×H)`;

  // --- HISTOGRAM CITRA ---
  } else if (f === "hist_gray") {
    out1 = grayArrayToImageData(grayA, w, h);
    histMode = "grayscale";
    title1 = "Citra Grayscale";
    status1 = "Histogram Grayscale ditampilkan di panel kanan bawah.";
    techText = "Analisis Histogram: Histogram Grayscale\nMenghitung frekuensi kemunculan nₖ untuk tiap intensitas k ∈ [0..255].";
  } else if (f === "hist_rgb") {
    out1 = cloneImageData(imgDataA);
    histMode = "rgb";
    title1 = "Citra RGB (Asli)";
    status1 = "Histogram kanal R, G, B ditampilkan bertumpuk.";
    techText = "Analisis Histogram: Histogram RGB\nMenampilkan distribusi frekuensi piksel masing-masing kanal Merah, Hijau, dan Biru.";
  } else if (f === "hist_norm") {
    out1 = grayArrayToImageData(grayA, w, h);
    histMode = "normalized";
    title1 = "Grayscale (Histogram Normalisasi)";
    status1 = "Distribusi probabilitas p(rₖ) ditampilkan.";
    techText =
      `Analisis Histogram: Histogram Normalisasi\n` +
      `Rumus: p(rₖ) = nₖ / (M × N) dengan N = ${w * h} piksel\n` +
      `Jumlah total probabilitas Σp(rₖ) = 1.0000`;
  } else if (f === "hist_stretch") {
    const res = contrastStretching(grayA);
    out1 = grayArrayToImageData(res.data, w, h);
    histMode = "grayscale";
    title1 = "Histogram Stretching";
    status1 = "Peregangan rentang intensitas ke [0–255] selesai.";
    techText =
      `Pengolahan Histogram: Histogram Stretching\n` +
      `Min Asli: ${Math.round(res.minVal)} | Max Asli: ${Math.round(res.maxVal)}\n` +
      `Rumus: O = ((I - r_min) / (r_max - r_min)) × 255`;
  } else if (f === "hist_match") {
    const grayB = toGrayArray(imgDataB);
    const res = histogramMatching(grayA, grayB);
    out1 = grayArrayToImageData(res.data, w, h);
    histMode = "grayscale";
    title1 = "Histogram Matching (Specification)";
    status1 = "Distribusi intensitas Citra A disesuaikan ke Citra B.";
    techText =
      `Pengolahan Histogram: Histogram Matching (Specification)\n` +
      `Mean Citra A Awal : ${res.meanSrc.toFixed(1)}\n` +
      `Mean Citra B Ref. : ${res.meanRef.toFixed(1)}\n` +
      `Mean Hasil Match  : ${res.meanOut.toFixed(1)}\n` +
      `Metode: Pemetaan LUT z yang meminimalkan |CDF_ref(z) - CDF_src(r)|`;

  // --- TRANSFORMASI GEOMETRI ---
  } else if (f === "geo_translate") {
    const dx = Number(dxSlider.value);
    const dy = Number(dySlider.value);
    out1 = geoTranslate(imgDataA, dx, dy);
    histMode = "rgb";
    title1 = `Translasi (${dx}, ${dy})`;
    status1 = `Citra digeser dx=${dx} px, dy=${dy} px.`;
    techText = `Transformasi Geometri: Translasi\nRumus Inverse Mapping: sx = x - (${dx}), sy = y - (${dy})`;
  } else if (f === "geo_rotate") {
    const deg = Number(rotateSlider.value);
    out1 = geoRotate(imgDataA, deg);
    histMode = "rgb";
    title1 = `Rotasi (${deg}°)`;
    status1 = `Citra diputar ${deg}° dengan interpolasi bilinear.`;
    techText =
      `Transformasi Geometri: Rotasi (Pusat Citra)\n` +
      `Sudut: ${deg}° | Metode Sampling: Inverse Mapping + Interpolasi Bilinear`;
  } else if (f === "geo_scale") {
    const sx = Number(scaleXSlider.value);
    const sy = Number(scaleYSlider.value);
    out1 = geoScale(imgDataA, sx, sy);
    canvasHasil1.width = out1.width;
    canvasHasil1.height = out1.height;
    histMode = "rgb";
    title1 = `Scaling (${sx.toFixed(1)}×, ${sy.toFixed(1)}×)`;
    status1 = `Dimensi hasil: ${out1.width} × ${out1.height} px (Asli: ${w} × ${h} px).`;
    techText =
      `Transformasi Geometri: Scaling\n` +
      `Faktor Skala: X = ${sx.toFixed(1)}×, Y = ${sy.toFixed(1)}×\n` +
      `Dimensi Baru: ${out1.width} × ${out1.height} px | Interpolasi Bilinear`;
  } else if (f === "geo_flip") {
    const fm = flipSelect.value;
    out1 = geoFlip(imgDataA, fm);
    histMode = "rgb";
    const fLabel = fm === "horizontal" ? "Horizontal" : fm === "vertical" ? "Vertikal" : "Horizontal + Vertikal";
    title1 = `Flipping (${fLabel})`;
    status1 = `Pencerminan ${fLabel} selesai.`;
    techText = `Transformasi Geometri: Flipping (${fLabel})`;

  // --- PELACAKAN TEPI (NPM[9] = 4) ---
  } else if (f === "edge_compare") {
    const m1 = edgeMethod1.value;
    const m2 = edgeMethod2.value;
    const outMode = edgeOutputMode.value;
    const inv = edgeInvertCheck.checked;
    const comparing = edgeCompareCheck.checked;

    const r1 = runEdgeDetection(grayA, w, h, m1, T, outMode, inv);
    out1 = r1.imageData;
    title1 = `Hasil Tepi 1: ${m1.toUpperCase()}`;
    status1 = `Tepi: ${r1.metrics.edgePct.toFixed(2)}% | Mean Mag: ${r1.metrics.meanMag.toFixed(1)} | ${r1.metrics.elapsedMs.toFixed(1)} ms`;

    const kernelInfo = (m) => {
      if (m === "sobel") return `Kernel Sobel X:\n${formatMatrix(SOBEL_X)}\nKernel Sobel Y:\n${formatMatrix(SOBEL_Y)}`;
      if (m === "prewitt") return `Kernel Prewitt X:\n${formatMatrix(PREWITT_X)}\nKernel Prewitt Y:\n${formatMatrix(PREWITT_Y)}`;
      return `Kernel Roberts X:\n${formatMatrix(ROBERTS_X)}\nKernel Roberts Y:\n${formatMatrix(ROBERTS_Y)}`;
    };

    let report =
      `Pelacakan Tepi (NPM[9] = 4) | Mode: ${outMode === "binary" ? `Biner (T=${T})` : "Magnitudo Grayscale"}\n` +
      `Rumus Magnitudo: M = sqrt(Gx² + Gy²)\n\n` +
      `[Metode 1: ${m1.toUpperCase()}]\n` +
      `- Piksel Tepi (M ≥ ${T}) : ${r1.metrics.edgeCount} (${r1.metrics.edgePct.toFixed(2)}%)\n` +
      `- Rata-rata Magnitudo    : ${r1.metrics.meanMag.toFixed(2)} | Maks: ${r1.metrics.maxMag.toFixed(2)}\n` +
      `- Waktu Komputasi        : ${r1.metrics.elapsedMs.toFixed(2)} ms\n` +
      `${kernelInfo(m1)}`;

    if (comparing) {
      const r2 = runEdgeDetection(grayA, w, h, m2, T, outMode, inv);
      out2 = r2.imageData;
      title2 = `Hasil Tepi 2: ${m2.toUpperCase()}`;
      status2 = `Tepi: ${r2.metrics.edgePct.toFixed(2)}% | Mean Mag: ${r2.metrics.meanMag.toFixed(1)} | ${r2.metrics.elapsedMs.toFixed(1)} ms`;

      report +=
        `\n\n[Metode 2: ${m2.toUpperCase()}]\n` +
        `- Piksel Tepi (M ≥ ${T}) : ${r2.metrics.edgeCount} (${r2.metrics.edgePct.toFixed(2)}%)\n` +
        `- Rata-rata Magnitudo    : ${r2.metrics.meanMag.toFixed(2)} | Maks: ${r2.metrics.maxMag.toFixed(2)}\n` +
        `- Waktu Komputasi        : ${r2.metrics.elapsedMs.toFixed(2)} ms\n` +
        `${kernelInfo(m2)}`;
    }

    techText = report;
  }

  // Tampilkan output ke canvas
  ctxHasil1.putImageData(out1, 0, 0);
  labelHasil1.textContent = title1;
  infoStatus1.textContent = status1;

  if (out2 && edgeCompareCheck.checked && f === "edge_compare") {
    ctxHasil2.putImageData(out2, 0, 0);
    labelHasil2.textContent = title2;
    infoStatus2.textContent = status2;
  }

  renderHistogram(out1, histMode);
  infoTeknis.textContent = techText;
}

function resetAplikasi() {
  if (!imgDataA) {
    infoStatus1.textContent = "Belum ada citra untuk di-reset.";
    return;
  }
  canvasHasil1.width = imgDataA.width;
  canvasHasil1.height = imgDataA.height;
  ctxHasil1.putImageData(imgDataA, 0, 0);
  labelHasil1.textContent = "Citra Asli (Di-reset)";
  infoStatus1.textContent = "Hasil dikembalikan ke citra A asli.";

  if (!canvasCard2.classList.contains("hidden")) {
    canvasHasil2.width = imgDataA.width;
    canvasHasil2.height = imgDataA.height;
    ctxHasil2.clearRect(0, 0, imgDataA.width, imgDataA.height);
    labelHasil2.textContent = "Citra Hasil Pembanding";
    infoStatus2.textContent = "Menunggu proses perbandingan.";
  }

  renderHistogram(imgDataA, "grayscale");
  infoTeknis.textContent = "Tampilan di-reset ke Citra A asli. Pilih fitur lalu klik \"Terapkan Proses\".";
}

function downloadCanvas(canvas, suffix) {
  if (!imgDataA) {
    alert("Belum ada citra hasil untuk diunduh.");
    return;
  }
  const link = document.createElement("a");
  link.download = `citralab-2517051064-${suffix}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

// ===== EVENT LISTENERS =====
inputGambarA.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const ratio = Math.min(1, MAX_DIM / img.width, MAX_DIM / img.height);
    const w = Math.max(1, Math.round(img.width * ratio));
    const h = Math.max(1, Math.round(img.height * ratio));

    canvasAsli.width = w;
    canvasAsli.height = h;
    canvasHasil1.width = w;
    canvasHasil1.height = h;
    canvasHasil2.width = w;
    canvasHasil2.height = h;

    ctxAsli.drawImage(img, 0, 0, w, h);
    imgDataA = ctxAsli.getImageData(0, 0, w, h);
    ctxHasil1.putImageData(imgDataA, 0, 0);

    rebuildImageDataB();
    renderHistogram(imgDataA, "grayscale");

    infoCitraA.textContent = `Dimensi kerja: ${w} × ${h} px (Asli: ${img.width} × ${img.height} px)`;
    labelHasil1.textContent = "Citra Asli";
    infoStatus1.textContent = "Citra A siap diproses.";
    URL.revokeObjectURL(url);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    alert("Gagal memuat Citra A. Pastikan file JPG/PNG valid.");
  };
  img.src = url;
});

inputGambarB.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    rawImgB = img;
    if (imgDataA) {
      rebuildImageDataB();
    }
    URL.revokeObjectURL(url);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    alert("Gagal memuat Citra B. Pastikan file JPG/PNG valid.");
  };
  img.src = url;
});

kategoriSelect.addEventListener("change", populateFiturOptions);
fiturSelect.addEventListener("change", syncParamsUI);
arithSourceSelect.addEventListener("change", syncParamsUI);
edgeCompareCheck.addEventListener("change", syncParamsUI);
edgeOutputMode.addEventListener("change", syncParamsUI);

thresholdSlider.addEventListener("input", () => (thresholdVal.textContent = thresholdSlider.value));
brightnessSlider.addEventListener("input", () => (brightnessVal.textContent = brightnessSlider.value));
contrastSlider.addEventListener("input", () => (contrastVal.textContent = `${Number(contrastSlider.value).toFixed(1)}×`));
adaptiveCSlider.addEventListener("input", () => (adaptiveCVal.textContent = adaptiveCSlider.value));
dxSlider.addEventListener("input", () => (dxVal.textContent = `${dxSlider.value} px`));
dySlider.addEventListener("input", () => (dyVal.textContent = `${dySlider.value} px`));
rotateSlider.addEventListener("input", () => (rotateVal.textContent = `${rotateSlider.value}°`));
scaleXSlider.addEventListener("input", () => (scaleXVal.textContent = `${Number(scaleXSlider.value).toFixed(1)}×`));
scaleYSlider.addEventListener("input", () => (scaleYVal.textContent = `${Number(scaleYSlider.value).toFixed(1)}×`));

btnProses.addEventListener("click", prosesCitra);
btnReset.addEventListener("click", resetAplikasi);
btnDownload1.addEventListener("click", () => downloadCanvas(canvasHasil1, fiturSelect.value));
btnDownload2.addEventListener("click", () => downloadCanvas(canvasHasil2, `${fiturSelect.value}-${edgeMethod2.value}`));

// Inisialisasi awal
populateFiturOptions();