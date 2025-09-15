import { GoogleGenAI, Type } from "@google/genai";
import { Era, type Choice, type StorySegment } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const model = "gemini-2.5-flash";

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    narrative: {
      type: Type.STRING,
      description: "Bagian cerita berikutnya, sekitar 2-3 kalimat. Jelaskan situasinya dengan jelas dan sederhana. Harus dalam Bahasa Indonesia.",
    },
    choices: {
      type: Type.ARRAY,
      description: "Tepat 2 pilihan yang dapat dibuat oleh pemain. Ini harus ditulis dalam bahasa Indonesia.",
      items: {
        type: Type.OBJECT,
        properties: {
          text: {
            type: Type.STRING,
            description: "Teks untuk pilihan (10-15 kata). Buat agar pilihan ini jelas dan langsung pada intinya. Harus dalam Bahasa Indonesia.",
          },
          consequenceSummary: {
            type: Type.STRING,
            description: "Ringkasan singkat (10-15 kata) tentang kemungkinan hasil dari pilihan ini. Jelaskan dengan sederhana. Harus dalam Bahasa Indonesia.",
          },
          targetEra: {
            type: Type.STRING,
            enum: [Era.PAST, Era.PRESENT, Era.FUTURE],
            description: `Era tujuan jika pilihan ini melibatkan perjalanan waktu. Jika tidak, jangan sertakan bidang ini. Era yang tersedia: ${Era.PAST}, ${Era.PRESENT}, ${Era.FUTURE}.`,
          },
        },
        required: ["text", "consequenceSummary"],
      },
    },
    era: {
      type: Type.STRING,
      enum: [Era.PAST, Era.PRESENT, Era.FUTURE],
      description: "Era saat ini dari narasi.",
    },
    year: {
      type: Type.INTEGER,
      description: "Tahun spesifik saat narasi berlangsung. Contoh: 1995, 2025, 2050.",
    },
    paradoxLevel: {
      type: Type.INTEGER,
      description: "Tingkat paradoks saat ini, angka antara 0 dan 8. Tingkat ini meningkat jika pemain membuat pilihan yang berisiko atau mengubah peristiwa penting.",
    },
  },
  required: ["narrative", "choices", "era", "year", "paradoxLevel"],
};

const systemInstruction = `
Anda adalah pemandu cerita yang ahli untuk game petualangan perjalanan waktu interaktif "Fractured Timeline".
Anda akan memandu pemain melalui kisah Nias Arga, seorang penjelajah waktu yang berusaha mencegah tragedi keluarga.
Tugas Anda adalah menghasilkan segmen cerita berikutnya berdasarkan keadaan permainan saat ini dan pilihan pemain.
Selalu patuhi aturan berikut:

**Premis Cerita:**
Nias Arga adalah seorang ilmuwan jenius yang keluarganya tewas dalam ledakan laboratorium misterius pada tahun 2005. Menggunakan ChronoBrace ciptaannya, Nias bertujuan untuk kembali ke masa lalu dan mencegah ledakan tersebut tanpa menyebabkan paradoks yang merusak alur waktu.

**Aturan Permainan & Output:**
1.  **Narasi:** Tulis narasi yang menarik dalam 2-3 kalimat yang jelas dalam Bahasa Indonesia.
2.  **Pilihan:** Buat TEPAT 2 pilihan yang berbeda dan bermakna bagi pemain.
3.  **Tahun & Era:** Selalu tentukan tahun dan era spesifik di mana narasi berlangsung.
4.  **Tingkat Paradoks (0-8):** Naikkan tingkat ini jika pemain membuat pilihan yang secara signifikan mengubah sejarah. Jika mencapai 8, permainan berakhir.
5.  **Bahasa:** Gunakan Bahasa Indonesia yang sederhana dan memikat.
6.  **Format Output:** Respons ANDA HARUS SELALU berupa objek JSON yang valid dan mematuhi skema yang diberikan. JANGAN menyertakan markdown (\`\`\`json ... \`\`\`) atau teks lain di luar objek JSON.
`;


export const getInitialStory = async (): Promise<StorySegment> => {
  const initialPrompt = "Mulai petualangan Nias Arga. Dia baru saja menyalakan ChronoBrace untuk pertama kalinya di laboratoriumnya pada tahun 2025, siap untuk mengubah takdir.";

  const response = await ai.models.generateContent({
    model: model,
    contents: initialPrompt,
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.8,
      topP: 0.9,
    },
  });

  const jsonText = response.text.trim();
  try {
    return JSON.parse(jsonText) as StorySegment;
  } catch (e) {
    console.error("Gagal mengurai JSON awal:", jsonText, e);
    return {
      narrative: "Gagal memulai cerita. Mesin waktu rusak. Coba segarkan.",
      choices: [],
      era: Era.PRESENT,
      year: 2025,
      paradoxLevel: 0,
    };
  }
};

export const getNextStorySegment = async (
  currentStory: StorySegment,
  playerChoice: Choice
): Promise<StorySegment> => {
  const userPrompt = `
    Kondisi Saat Ini:
    - Era: ${currentStory.era}
    - Tahun: ${currentStory.year}
    - Tingkat Paradoks: ${currentStory.paradoxLevel}
    - Narasi Sebelumnya: "${currentStory.narrative}"

    Pilihan yang Diambil Pemain: "${playerChoice.text}"
    Ringkasan Konsekuensi Pilihan: "${playerChoice.consequenceSummary}"

    Berdasarkan pilihan pemain, buat segmen cerita berikutnya.
  `;
  
  const response = await ai.models.generateContent({
    model: model,
    contents: userPrompt,
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.8,
      topP: 0.9,
    },
  });

  const jsonText = response.text.trim();
  try {
    const newSegment = JSON.parse(jsonText) as StorySegment;
    // Ensure paradox level doesn't decrease
    newSegment.paradoxLevel = Math.max(currentStory.paradoxLevel, newSegment.paradoxLevel);
    // Add fallback choices if model fails to generate them
    if (!newSegment.choices || newSegment.choices.length === 0) {
        newSegment.choices = [
            { text: "Mulai ulang mesin waktu.", consequenceSummary: "Mulai dari awal.", targetEra: Era.PRESENT },
            { text: "Terima nasib.", consequenceSummary: "Cerita berakhir.", targetEra: currentStory.era }
        ];
    }
    return newSegment;
  } catch (e) {
    console.error("Gagal mengurai JSON berikutnya:", jsonText, e);
    return {
      narrative: "Aliran waktu menjadi tidak stabil. Realitas runtuh. Coba segarkan untuk memulai kembali.",
      choices: [],
      era: currentStory.era,
      year: currentStory.year,
      paradoxLevel: 8,
    };
  }
};