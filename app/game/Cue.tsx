import {
  Hand,
  Sunrise,
  MoonStar,
  Gift,
  Frown,
  IdCard,
  Users,
  Star,
  Cat,
  Dog,
  Fish,
  Bird,
  Apple,
  Banana,
  Grape,
  Pencil,
  BookOpen,
  Armchair,
  Backpack,
  PersonStanding,
  Ear,
  Eye,
  AlarmClock,
  Toothbrush,
  Utensils,
  School,
  Bed,
  ShowerHead,
  Flame,
  Smile,
  Snail,
  IceCreamBowl,
  ArrowUpFromLine,
  Hospital, Library, ShoppingBasket, Trees, Landmark, TrainFront, Mail, Store,
  ArrowLeft, ArrowRight, ArrowUp, Octagon, CornerUpLeft, CornerUpRight,
  type LucideIcon,
} from "lucide-react";
const icons: Record<string, [LucideIcon, string]> = {
  Hello: [Hand, "#ffca62"],
  "Good morning": [Sunrise, "#ffb633"],
  "Good night": [MoonStar, "#909cff"],
  Goodbye: [Hand, "#ffca62"],
  "Thank you": [Gift, "#ff9289"],
  Sorry: [Frown, "#ffcb63"],
  name: [IdCard, "#91ddff"],
  friend: [Users, "#8be0c1"],
  cat: [Cat, "#ffbf66"],
  dog: [Dog, "#d9a778"],
  fish: [Fish, "#64d3ff"],
  bird: [Bird, "#8cdd88"],
  apple: [Apple, "#ff5960"],
  banana: [Banana, "#ffdb36"],
  grapes: [Grape, "#ac81ec"],
  pencil: [Pencil, "#ffca42"],
  book: [BookOpen, "#b8ecff"],
  chair: [Armchair, "#ed9d60"],
  bag: [Backpack, "#67bcff"],
  "Stand up": [PersonStanding, "#ffb459"],
  Listen: [Ear, "#ffc090"],
  "Raise your hand": [Hand, "#ffc36e"],
  Look: [Eye, "#afedff"],
  "wake up": [AlarmClock, "#ff9188"],
  "brush my teeth": [Toothbrush, "#68dec7"],
  "eat breakfast": [Utensils, "#ffb653"],
  "go to school": [School, "#ffd160"],
  read: [BookOpen, "#afeaff"],

  sleep: [Bed, "#b698ff"],
  "take a shower": [ShowerHead, "#8ee8ff"],
  tall: [ArrowUpFromLine, "#88dfbb"],
  cold: [IceCreamBowl, "#91dcff"],
  hot: [Flame, "#ff863a"],
  happy: [Smile, "#ffce45"],
  sad: [Frown, "#ffce45"],
  slow: [Snail, "#8bdfb4"],
  hospital: [Hospital, "#ffc0c8"],
  library: [Library, "#b8e8ff"],
  market: [ShoppingBasket, "#ffc86d"],
  park: [Trees, "#9bdfa2"],
  bank: [Landmark, "#a8b9e9"],
  station: [TrainFront, "#acd9f7"],
  "post office": [Mail, "#ffcf70"],
  shop: [Store, "#ffc797"],
  restaurant: [Utensils, "#ffb653"],
  "turn left": [ArrowLeft, "#91ddff"],
  "turn right": [ArrowRight, "#91ddff"],
  "go straight": [ArrowUp, "#91ddff"],
  stop: [Octagon, "#ff525d"],
};
const colors: Record<string, string> = {
  red: "#f32f3c",
  blue: "#1674ee",
  yellow: "#ffde22",
  green: "#19ae55",
};
// Offline picture cues: a main symbol plus concrete contextual symbols.
// Each composition has a descriptive accessible name and needs no assets.
const scenes = [
  ["g4-wake-up", "⏰", "🛏️", "🌅", "Alarm berbunyi, tempat tidur, matahari terbit"],
  ["g4-brush-teeth", "🪥", "🦷", "🫧", "Sikat gigi, gigi, dan busa"],
  ["g4-shower", "🚿", "🧼", "💧", "Pancuran air, sabun, dan tetesan air"],
  ["g4-go-school", "🏫", "🎒", "🚶", "Anak berjalan dengan tas menuju sekolah"],
  ["g4-football", "⚽", "🥅", "👟", "Bola sepak, gawang, dan sepatu"],
  ["g4-read", "📖", "👀", "💡", "Buku terbuka yang dibaca"],
  ["g4-sleep", "🛌", "🌙", "💤", "Orang tidur di tempat tidur pada malam hari"],
  ["g4-breakfast", "🍳", "🍞", "🥛", "Telur, roti, dan susu untuk makan pagi"],
  ["g4-school", "🏫", "🎒", "✏️", "Gedung sekolah, tas, dan pensil"],
  ["g4-hospital", "🏥", "🚑", "🩺", "Gedung rumah sakit, ambulans, dan stetoskop"],
  ["g4-library", "📚", "📖", "🪑", "Tumpukan buku, buku terbuka, dan kursi baca"],
  ["g4-market", "🧺", "🍎", "🥬", "Keranjang belanja, buah, dan sayuran"],
  ["g4-park", "🌳", "🌷", "🛝", "Pohon, bunga, dan tempat bermain"],
  ["g4-bank", "🏦", "💰", "💳", "Gedung bank, uang, dan kartu"],
  ["g4-station", "🚉", "🚆", "🎫", "Stasiun, kereta, dan tiket"],
  ["g4-post-office", "📮", "✉️", "📦", "Kotak surat, amplop, dan paket"],
] as const;

export function Cue({ image }: { image: string }) {
  const n = ["", "one", "two", "three", "four"].indexOf(image);
  const [Icon, fill] = icons[image] || [];
  const scene = scenes.findIndex(([id]) => id === image);
  if (scene >= 0) {
    return <span className="cue grade4-cue scene-cue" role="img" aria-label={scenes[scene][4]} data-cue={image}>
      <span aria-hidden="true" className={`scene-tile scene-${scene}`}>
        <span className="scene-side">{scenes[scene][2]}</span>
        <span className="scene-main">{scenes[scene][1]}</span>
        <span className="scene-side">{scenes[scene][3]}</span>
      </span>
    </span>;
  }
  if (["turn left", "turn right", "go straight", "stop"].includes(image)) {
    const Sign = image === "turn left" ? CornerUpLeft : image === "turn right" ? CornerUpRight : ArrowUp;
    const label = image === "turn left" ? "Rambu panah membelok ke kiri" : image === "turn right" ? "Rambu panah membelok ke kanan" : image === "go straight" ? "Rambu panah lurus ke atas" : "Rambu merah bertuliskan STOP";
    return <span className="cue grade4-cue direction-cue" role="img" aria-label={label} data-cue={image}>
      {image === "stop" ? <span aria-hidden="true" className="stop-sign"><b>STOP</b></span> : <span className="direction-sign"><Sign aria-hidden="true" strokeWidth={3.2} /></span>}
    </span>;
  }
  if (image.startsWith("clock-")) {
    const [, h, m] = image.split("-").map(Number);
    return <span className="cue grade4-cue clock-cue" role="img" aria-label={`Jam analog: jarum pendek pada ${h}${m ? " menuju angka berikutnya" : ""}, jarum panjang pada ${m === 30 ? "6" : "12"}`} data-cue={image}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="47" fill="#fffaf0" stroke="#19395a" strokeWidth="4" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M50 6.5V10" transform={`rotate(${i * 30} 50 50)`} stroke="#19395a" strokeWidth="1.5" strokeLinecap="round" />)}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i + 1) * Math.PI / 6;
          return <text key={i} x={50 + 34 * Math.sin(a)} y={50 - 34 * Math.cos(a)} fontSize="10.5" fontWeight="bold" fill="#19395a" textAnchor="middle" dominantBaseline="central">{i + 1}</text>;
        })}
        <path d="M50 50V20" transform={`rotate(${m * 6} 50 50)`} stroke="#ce3444" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M50 50V30" transform={`rotate(${h * 30 + m / 2} 50 50)`} stroke="#19395a" strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="50" r="3" fill="#19395a" />
      </svg>
    </span>;
  }
  if (["cat-under", "cat-on", "cat-in"].includes(image)) {
    const inBox = image === "cat-in";
    const y = image === "cat-on" ? 4 : inBox ? 40 : 64;
    return <span className="cue grade4-cue position-cue" role="img" aria-label={inBox ? "Kucing berada di dalam kotak terbuka" : image === "cat-on" ? "Kaki kucing menapak pada permukaan meja" : "Kucing duduk di lantai di antara kaki meja"} data-cue={image}>
      <svg viewBox="0 0 140 116" aria-hidden="true">
        <path d="M6 109H134" stroke="#b1c6d5" strokeWidth="3" strokeLinecap="round" />
        {inBox ? <path d="M21 52L32 43H108L119 52L110 108H30Z" fill="#c2874b" stroke="#19395a" strokeWidth="3" /> : <g fill="#dba15d" stroke="#19395a" strokeWidth="3"><rect x="19" y="56" width="11" height="52" rx="2"/><rect x="110" y="56" width="11" height="52" rx="2"/><rect x="9" y="47" width="122" height="12" rx="3" fill="#d59b5a"/></g>}
        <g transform={`translate(39 ${y})`} fill="#ffbf66" stroke="#19395a" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M41 32Q56 36 57 25Q57 14 62 16Q70 24 64 35Q59 44 44 40" strokeLinecap="round" />
          <ellipse cx="29" cy="34" rx="23" ry="9" />
          <path d="M1 15V2L12 10Q20 6 28 10L39 2V16Q42 36 20 36Q0 36 1 15Z" />
          <ellipse cx="13" cy="22" rx="2.4" ry="3" fill="#19395a" /><ellipse cx="28" cy="22" rx="2.4" ry="3" fill="#19395a" />
          <path d="M17 27H23L20 30Z" fill="#b76b55" />
          <path d="M10 43H24M34 43H44" strokeLinecap="round" />
        </g>
        {inBox && <g stroke="#19395a" strokeWidth="3" strokeLinejoin="round"><path d="M21 69H119L110 108H30Z" fill="#efa95d"/><path d="M21 52L4 65L21 72L38 57ZM119 52L136 65L119 72L102 57Z" fill="#f9c27f"/><path d="M61 71H79V88H61Z" fill="#e5cd9d" stroke="none" /></g>}
      </svg>
    </span>;
  }
  return (
    <span className="cue" role="img" aria-label={image} data-cue={image}>
      {n > 0 ? (
        Array.from({ length: n }, (_, i) => (
          <Star key={i} fill="#ffd332" stroke="#a55805" />
        ))
      ) : colors[image] ? (
        <svg viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="#183960"
            strokeWidth="3"
            fill={colors[image]}
          />
          <ellipse
            cx="22"
            cy="19"
            rx="9"
            ry="5"
            transform="rotate(-36 22 19)"
            fill="white"
            opacity=".6"
          />
        </svg>
      ) : image === "play football" ? (
        <svg viewBox="0 0 64 64" fill="#19395a">
          <circle
            cx="32"
            cy="32"
            r="29"
            fill="white"
            stroke="#19395a"
            strokeWidth="3"
          />
          <path d="M32 19L44 28 39 42H25L20 28Z" />
          {[0, 72, 144, 216, 288].map((a) => (
            <g key={a} transform={"rotate(" + a + " 32 32)"}>
              <path d="M22 5Q32 1 42 5L32 12Z" />
              <path d="M32 10V20" stroke="#19395a" strokeWidth="2" />
            </g>
          ))}
        </svg>
      ) : image === "watermelon" ? (
        <svg viewBox="0 0 64 64">
          <path d="M2 17H62A30 30 0 0 1 2 17" fill="#169657" />
          <path
            d="M8 17H56A24 24 0 0 1 8 17"
            fill="#ff5866"
            stroke="#cff685"
            strokeWidth="3"
          />
          {[19, 26, 32, 38, 45].map((x, i) => (
            <ellipse
              key={x}
              cx={x}
              cy={22 + (i % 2) * 8}
              rx="1.5"
              ry="2.5"
              fill="#342838"
            />
          ))}
        </svg>
      ) : image === "big" || image === "small" ? (
        <svg viewBox="0 0 74 54">
          {[12, 47].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={i ? 27 : 42}
              r={i ? 24 : 9}
              fill={i === Number(image === "big") ? "#227cde" : "#fff"}
              stroke="#143b73"
              strokeWidth="2"
            />
          ))}
        </svg>
      ) : Icon ? (
        <Icon fill={fill} stroke="#183960" strokeWidth={1.65} />
      ) : null}
    </span>
  );
}
