// LOCK PIP: satu formula ringkas agar Pip tetap Pip di setiap shot.
// Jangkar visual, suara, dan angka teknis dikunci sejak awal supaya
// regenerasi shot mana pun tidak menggeser identitas karakternya.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = `LOCK PIP — konsistensi karakter video AI
1) REF SHEET: Pip kurir rubah, jaket mustard #E8A812, syal teal #0E7C7B, ransel cokelat, telinga runcing ujung hitam, mata amber, moncong krem, kepala:badan 1:2,5; turnaround 3 sisi+6 ekspresi.
2) SHOT: [Pip+aksi]+[lokasi]+[medium shot eye-level 35mm]+[golden hour]+[3D sinematik]; 1 aksi/shot 3-5 dtk; negatif: karakter lain, teks, deformasi.
3) CONTINUITY: seed 4217, reference 0.85, LoRA 0.7, CFG 6,5, sampler sama; kunci palet/kostum/proporsi; frame akhir=awal berikutnya.
4) VOICE: ceria 210Hz, 150wpm, jeda 0,3 dtk; lip-sync fonem A-E-I-O-U-MBP, mulut tutup saat diam, kedip 3-4 dtk.
5) AUDIO: ambience -24dB, music -18dB, dialog -6dB, ducking -6dB, fade 0,5 dtk, -14 LUFS.
6) QC+EXPORT: cek wajah/kostum/warna, upscale 2x, interpolasi 24-30fps, deflicker; export 1080x1920 H.264 16Mbps, AAC 192kbps.
TROUBLESHOOTING: wajah berubah>reference 0,9/LoRA 0,6; warna geser>kunci hex+seed; bibir meleset>geser 80ms; flicker>deflicker; tangan cacat>crop.`;

// Gerbang panjang: entry teks wajib 1-1000 karakter, tanpa pengecualian.
if (formula.length < 1 || formula.length > 1000) {
  throw new Error(`Panjang formula ${formula.length} di luar 1-1000 karakter`);
}

// Output deterministik: teks yang sama persis pada setiap run.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
console.log(`entry.txt ditulis: ${formula.length}/1000 karakter`);
