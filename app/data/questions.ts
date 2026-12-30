import { grade4Bank, grade4Topics } from "./grade4.ts";

export const topics = [
  ["Greetings and Introductions", "Numbers and Colors"],
  ["Animals and Fruits", "Classroom Objects and Instructions"],
  ["Daily Activities", "Simple Descriptions"],
  grade4Topics,
];
export const levels = ["Easy", "Medium", "Hard"];
export const general = "General Challenge";
// English, Indonesian, visual cue, sentence with a gap
const units = [
  [
    ["Hello", "halo", "Hello", "___! I am Lina."],
    ["Good morning", "selamat pagi", "Good morning", "It is 7 a.m. ___!"],
    ["Good night", "selamat tidur", "Good night", "Time for bed. ___!"],
    ["Goodbye", "selamat tinggal", "Goodbye", "I must go. ___!"],
    ["Thank you", "terima kasih", "Thank you", "A gift for me? ___!"],
    ["Sorry", "maaf", "Sorry", "I broke your pen. ___!"],
    ["name", "nama", "name", "My ___ is Budi."],
    ["friend", "teman", "friend", "Rani is my ___."],
  ],
  [
    ["one", "satu", "one", "I see ___ star."],
    ["two", "dua", "two", "I see ___ stars."],
    ["three", "tiga", "three", "I see ___ stars."],
    ["four", "empat", "four", "I see ___ stars."],
    ["red", "merah", "red", "The ball is ___."],
    ["blue", "biru", "blue", "The ball is ___."],
    ["yellow", "kuning", "yellow", "The ball is ___."],
    ["green", "hijau", "green", "The ball is ___."],
  ],
  [
    ["cat", "kucing", "cat", "A ___ says meow."],
    ["dog", "anjing", "dog", "A ___ says woof."],
    ["fish", "ikan", "fish", "A ___ has fins."],
    ["bird", "burung", "bird", "A ___ has feathers."],
    ["apple", "apel", "apple", "I see a red ___."],
    ["banana", "pisang", "banana", "I peel a yellow ___."],
    ["grapes", "anggur", "grapes", "These ___ are purple."],
    ["watermelon", "semangka", "watermelon", "A ___ is green outside."],
  ],
  [
    ["pencil", "pensil", "pencil", "I draw with a ___."],
    ["book", "buku", "book", "I read a ___."],
    ["chair", "kursi", "chair", "I sit on a ___."],
    ["bag", "tas", "bag", "I put my books in my ___."],
    ["Stand up", "berdiri", "Stand up", "Get up from your chair. ___!"],
    ["Listen", "dengarkan", "Listen", "Use your ears. ___!"],
    [
      "Raise your hand",
      "angkat tangan",
      "Raise your hand",
      "Want to answer? ___!",
    ],
    ["Look", "lihat", "Look", "Use your eyes. ___!"],
  ],
  [
    ["wake up", "bangun tidur", "wake up", "My alarm rings. I ___."],
    [
      "brush my teeth",
      "menyikat gigi",
      "brush my teeth",
      "I use a toothbrush to ___.",
    ],
    [
      "eat breakfast",
      "sarapan",
      "eat breakfast",
      "I ___ in the morning. I eat toast.",
    ],
    [
      "go to school",
      "pergi ke sekolah",
      "go to school",
      "I ___ to learn with my class.",
    ],
    ["read", "membaca", "read", "I ___ a story."],
    [
      "play football",
      "bermain sepak bola",
      "play football",
      "I kick a ball when I ___.",
    ],
    ["sleep", "tidur", "sleep", "I ___ in bed at night."],
    ["take a shower", "mandi", "take a shower", "I use soap when I ___."],
  ],
  [
    ["big", "besar", "big", "The blue ball is ___."],
    ["small", "kecil", "small", "The blue ball is ___."],
    ["tall", "tinggi", "tall", "A giraffe has long legs. It is ___."],
    ["cold", "dingin", "cold", "Ice cream is ___."],
    ["hot", "panas", "hot", "Fire is ___."],
    ["happy", "senang", "happy", "I smile when I am ___."],
    ["sad", "sedih", "sad", "I cry when I am ___."],
    ["slow", "lambat", "slow", "A snail is ___."],
  ],
];
// A contextual clue for each existing item, rather than a bare translation.
const clues = [
  ["Sapaan ini digunakan saat bertemu atau memperkenalkan diri.", "Sapaan ini digunakan pada pagi hari, misalnya pukul tujuh pagi.", "Ungkapan ini digunakan ketika akan tidur pada malam hari.", "Ungkapan ini digunakan saat berpisah atau akan pergi.", "Ungkapan ini digunakan ketika menerima bantuan atau hadiah.", "Ungkapan ini digunakan untuk meminta maaf ketika melakukan kesalahan.", "Kata ini digunakan saat menyebut identitas seseorang.", "Kata ini menyebut seseorang yang berteman dengan kita."],
  ["Hitung jumlah bintang satu per satu: ada satu.", "Hitung jumlah bintang satu per satu: ada dua.", "Hitung jumlah bintang satu per satu: ada tiga.", "Hitung jumlah bintang satu per satu: ada empat.", "Bola pada gambar berwarna merah.", "Bola pada gambar berwarna biru.", "Bola pada gambar berwarna kuning.", "Bola pada gambar berwarna hijau."],
  ["Hewan ini biasanya bersuara meong.", "Hewan ini biasanya bersuara guk-guk.", "Hewan ini memiliki sirip dan hidup di air.", "Hewan ini memiliki bulu dan sayap.", "Buah ini biasanya berbentuk bulat dan dapat berwarna merah.", "Buah ini berbentuk panjang, berkulit kuning, dan dikupas sebelum dimakan.", "Buah ini tumbuh bergerombol dan dapat berwarna ungu.", "Buah ini memiliki kulit hijau dan daging yang biasanya merah."],
  ["Benda ini digunakan untuk menulis atau menggambar.", "Benda ini berisi halaman yang dapat dibaca.", "Benda ini digunakan untuk duduk.", "Benda ini digunakan untuk membawa buku atau alat tulis.", "Instruksi ini meminta kita bangun dari posisi duduk.", "Instruksi ini meminta kita menggunakan telinga untuk menyimak.", "Instruksi ini meminta kita mengangkat tangan, misalnya sebelum menjawab.", "Instruksi ini meminta kita memperhatikan sesuatu dengan mata."],
  ["Kegiatan ini dilakukan setelah alarm berbunyi pada pagi hari.", "Kegiatan ini dilakukan dengan sikat gigi untuk membersihkan gigi.", "Kegiatan ini adalah makan pertama pada pagi hari, misalnya makan roti.", "Kegiatan ini berarti berangkat ke tempat belajar bersama teman sekelas.", "Kegiatan ini dilakukan untuk memahami tulisan atau cerita.", "Kegiatan ini menggunakan bola yang ditendang dengan kaki.", "Kegiatan ini biasanya dilakukan di tempat tidur pada malam hari.", "Kegiatan ini menggunakan air dan sabun untuk membersihkan tubuh."],
  ["Bola biru pada ilustrasi lebih besar daripada bola lainnya.", "Bola biru pada ilustrasi lebih kecil daripada bola lainnya.", "Kata ini menjelaskan tinggi suatu benda atau makhluk, seperti jerapah.", "Kata ini menggambarkan suhu rendah, seperti es krim.", "Kata ini menggambarkan suhu tinggi, seperti api.", "Kata ini menggambarkan perasaan gembira, misalnya saat tersenyum.", "Kata ini menggambarkan perasaan sedih, misalnya saat menangis.", "Kata ini menyatakan gerakan yang tidak cepat, seperti siput."],
];

const legacyBank = units.flatMap((rows, u) =>
  levels.flatMap((difficulty, d) =>
    rows.map(([en, id, image, gap], i) => {
      const grade = Math.floor(u / 2) + 1,
        topic = topics[grade - 1][u % 2];
      const instruction = u === 3 && i >= 4;
      const reverse = d === 1;
      const question =
        d === 2
          ? gap
          : reverse
            ? "Apa arti “" + en + "”?"
            : u === 1
              ? i < 4
                ? "How many stars?"
                : "What color is it?"
              : u === 2 || (u === 3 && !instruction)
                ? en === "grapes"
                  ? "What are these?"
                  : "What is this?"
                : "Bahasa Inggris untuk “" + id + "”?";
      // Keep distractors in the same vocabulary group for objects, colours and instructions.
      const group =
        u === 1 || u === 2 || u === 3
          ? rows.slice(i < 4 ? 0 : 4, i < 4 ? 4 : 8)
          : rows;
      const options = Array.from(
        { length: grade === 1 ? 3 : 4 },
        (_, j) => group[(i + j) % group.length][reverse ? 1 : 0],
      );
      if (d === 2 && u === 0 && i === 0)
        options.splice(1, 2, "Thank you", "Goodbye");
      if (d === 2 && u === 0 && i === 6) options.splice(1, 2, "Sorry", "Hello");
      if (d === 2 && u === 4 && i === 2)
        options.splice(
          1,
          3,
          "brush my teeth",
          "take a shower",
          "play football",
        );
      return {
        id: [u, d, i].join("-"),
        grade,
        phase: grade === 3 ? "B" : "A",
        topic,
        difficulty,
        questionType:
          d === 2
            ? "completion"
            : reverse
              ? instruction
                ? "instruction"
                : "matching"
              : u === 1
                ? "picture"
                : u === 2 || (u === 3 && !instruction)
                  ? "identifying"
                  : "multiple-choice",
        question,
        image:
          grade === 1 || !d || (d === 2 && (u === 2 || u === 4 || u === 5))
            ? image
            : null,
        options,
        correctAnswer: options[0],
        explanation: `“${en}” berarti “${id}”. ${u === 1 && reverse ? (i < 4 ? "Kata ini menunjukkan jumlah benda." : "Kata ini menunjukkan warna benda.") : u === 5 && reverse && i < 2 ? (i === 0 ? "Kata ini menjelaskan ukuran yang besar, misalnya gajah dibandingkan tikus." : "Kata ini menjelaskan ukuran yang kecil, misalnya tikus dibandingkan gajah.") : clues[u][i]}`,
      };
    }),
  ),
);
export const bank = [...legacyBank, ...grade4Bank];
export function select(grade: number, topic: string, difficulty: string) {
  return bank.filter(
    (q) =>
      q.grade === grade &&
      (topic === general || q.topic === topic) &&
      q.difficulty === difficulty,
  );
}
export type Question = (typeof bank)[number];
