// ─── Types ────────────────────────────────────────────────────────────────────
export type Category =
  | "cpu"
  | "gpu"
  | "motherboard"
  | "ram"
  | "storage"
  | "psu"
  | "case"
  | "cooler";

export interface Part {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  amazonUrl: string;
  specs: string;
  tdp?: number;
  socket?: string;
  wattage?: number;
  formFactor?: string;
}

export interface Build {
  cpu: Part;
  gpu: Part;
  motherboard: Part;
  ram: Part;
  storage: Part;
  psu: Part;
  case: Part;
  cooler: Part;
  totalPrice: number;
  buildName: string;
  summary: string;
}

export interface UserAnswers {
  useCase: string;
  resolution: string;
  budget: string;
  priority: string;
  extras: string;
}

// ─── Questions ────────────────────────────────────────────────────────────────
export const STEPS = [
  {
    id: "useCase",
    question: "What will you mainly use this PC for?",
    subtitle: "We'll optimize parts around your primary use case",
    options: [
      {
        value: "gaming",
        label: "Gaming",
        icon: "🎮",
        desc: "AAA titles, competitive games",
      },
      {
        value: "workstation",
        label: "Content Creation",
        icon: "🎬",
        desc: "Video editing, 3D, rendering",
      },
      {
        value: "streaming",
        label: "Gaming + Streaming",
        icon: "📡",
        desc: "Play and stream simultaneously",
      },
      {
        value: "office",
        label: "Work & Study",
        icon: "💼",
        desc: "Productivity, browsing, light tasks",
      },
    ],
  },
  {
    id: "resolution",
    question: "What monitor resolution are you targeting?",
    subtitle: "This determines how powerful your GPU needs to be",
    options: [
      {
        value: "1080p",
        label: "1080p",
        icon: "🖥️",
        desc: "Full HD — budget friendly",
      },
      {
        value: "1440p",
        label: "1440p / 2K",
        icon: "🖥️",
        desc: "Best price-to-performance",
      },
      {
        value: "4k",
        label: "4K",
        icon: "🖥️",
        desc: "Ultra HD — needs high-end GPU",
      },
      {
        value: "unsure",
        label: "Not sure yet",
        icon: "🤷",
        desc: "We'll pick a great default",
      },
    ],
  },
  {
    id: "budget",
    question: "What's your total budget?",
    subtitle: "Approximate spend across all PC parts",
    options: [
      {
        value: "500",
        label: "Under $600",
        icon: "💵",
        desc: "Budget build, great value",
      },
      {
        value: "900",
        label: "$600 – $1,000",
        icon: "💵",
        desc: "Mid-range sweet spot",
      },
      {
        value: "1500",
        label: "$1,000 – $2,000",
        icon: "💵",
        desc: "High-end performance",
      },
      {
        value: "2500",
        label: "$2,000+",
        icon: "💎",
        desc: "Enthusiast, no compromises",
      },
    ],
  },
  {
    id: "priority",
    question: "What matters most to you?",
    subtitle: "We'll balance the build around your priorities",
    options: [
      {
        value: "performance",
        label: "Raw Performance",
        icon: "⚡",
        desc: "Max FPS, fastest renders",
      },
      {
        value: "value",
        label: "Best Value",
        icon: "🎯",
        desc: "Most performance per dollar",
      },
      {
        value: "quiet",
        label: "Quiet & Cool",
        icon: "❄️",
        desc: "Silent, great thermals",
      },
      {
        value: "aesthetic",
        label: "Looks & RGB",
        icon: "✨",
        desc: "Beautiful build, tempered glass",
      },
    ],
  },
];

// ─── Parts DB ─────────────────────────────────────────────────────────────────
export const DB: Record<Category, Part[]> = {
  cpu: [
    {
      id: "cpu-1",
      name: "Ryzen 5 7600X",
      brand: "AMD",
      category: "cpu",
      price: 229,
      amazonUrl: "https://www.amazon.com/s?k=AMD+Ryzen+5+7600X&tag=yourtag-20",
      specs: "6C/12T · 4.7GHz · AM5",
      tdp: 105,
      socket: "AM5",
    },
    {
      id: "cpu-2",
      name: "Ryzen 7 7700X",
      brand: "AMD",
      category: "cpu",
      price: 299,
      amazonUrl: "https://www.amazon.com/s?k=AMD+Ryzen+7+7700X&tag=yourtag-20",
      specs: "8C/16T · 5.4GHz · AM5",
      tdp: 105,
      socket: "AM5",
    },
    {
      id: "cpu-3",
      name: "Ryzen 9 7900X",
      brand: "AMD",
      category: "cpu",
      price: 399,
      amazonUrl: "https://www.amazon.com/s?k=AMD+Ryzen+9+7900X&tag=yourtag-20",
      specs: "12C/24T · 5.6GHz · AM5",
      tdp: 170,
      socket: "AM5",
    },
    {
      id: "cpu-4",
      name: "Core i5-13600K",
      brand: "Intel",
      category: "cpu",
      price: 249,
      amazonUrl:
        "https://www.amazon.com/s?k=Intel+Core+i5-13600K&tag=yourtag-20",
      specs: "14C/20T · 5.1GHz · LGA1700",
      tdp: 125,
      socket: "LGA1700",
    },
    {
      id: "cpu-5",
      name: "Core i7-13700K",
      brand: "Intel",
      category: "cpu",
      price: 349,
      amazonUrl:
        "https://www.amazon.com/s?k=Intel+Core+i7-13700K&tag=yourtag-20",
      specs: "16C/24T · 5.4GHz · LGA1700",
      tdp: 125,
      socket: "LGA1700",
    },
    {
      id: "cpu-6",
      name: "Core i9-13900K",
      brand: "Intel",
      category: "cpu",
      price: 549,
      amazonUrl:
        "https://www.amazon.com/s?k=Intel+Core+i9-13900K&tag=yourtag-20",
      specs: "24C/32T · 5.8GHz · LGA1700",
      tdp: 253,
      socket: "LGA1700",
    },
  ],
  gpu: [
    {
      id: "gpu-1",
      name: "RTX 4060",
      brand: "NVIDIA",
      category: "gpu",
      price: 299,
      amazonUrl: "https://www.amazon.com/s?k=RTX+4060&tag=yourtag-20",
      specs: "8GB GDDR6 · Best for 1080p",
      tdp: 115,
    },
    {
      id: "gpu-2",
      name: "RTX 4060 Ti",
      brand: "NVIDIA",
      category: "gpu",
      price: 399,
      amazonUrl: "https://www.amazon.com/s?k=RTX+4060+Ti&tag=yourtag-20",
      specs: "16GB GDDR6 · Great streaming GPU",
      tdp: 165,
    },
    {
      id: "gpu-3",
      name: "RTX 4070",
      brand: "NVIDIA",
      category: "gpu",
      price: 549,
      amazonUrl: "https://www.amazon.com/s?k=RTX+4070&tag=yourtag-20",
      specs: "12GB GDDR6X · Best for 1440p",
      tdp: 200,
    },
    {
      id: "gpu-4",
      name: "RTX 4070 Ti",
      brand: "NVIDIA",
      category: "gpu",
      price: 749,
      amazonUrl: "https://www.amazon.com/s?k=RTX+4070+Ti&tag=yourtag-20",
      specs: "12GB GDDR6X · High-end 1440p/4K",
      tdp: 285,
    },
    {
      id: "gpu-5",
      name: "RTX 4080",
      brand: "NVIDIA",
      category: "gpu",
      price: 1099,
      amazonUrl: "https://www.amazon.com/s?k=RTX+4080&tag=yourtag-20",
      specs: "16GB GDDR6X · Enthusiast 4K",
      tdp: 320,
    },
    {
      id: "gpu-6",
      name: "RX 7700 XT",
      brand: "AMD",
      category: "gpu",
      price: 349,
      amazonUrl: "https://www.amazon.com/s?k=RX+7700+XT&tag=yourtag-20",
      specs: "12GB GDDR6 · Value 1440p",
      tdp: 245,
    },
    {
      id: "gpu-7",
      name: "RX 7900 XTX",
      brand: "AMD",
      category: "gpu",
      price: 899,
      amazonUrl: "https://www.amazon.com/s?k=RX+7900+XTX&tag=yourtag-20",
      specs: "24GB GDDR6 · Workstation / 4K",
      tdp: 355,
    },
  ],
  motherboard: [
    {
      id: "mb-1",
      name: "B650 Steel Legend",
      brand: "ASRock",
      category: "motherboard",
      price: 179,
      amazonUrl:
        "https://www.amazon.com/s?k=ASRock+B650+Steel+Legend&tag=yourtag-20",
      specs: "AM5 · DDR5 · ATX · WiFi 6",
      socket: "AM5",
      formFactor: "ATX",
    },
    {
      id: "mb-2",
      name: "X670E Taichi",
      brand: "ASRock",
      category: "motherboard",
      price: 349,
      amazonUrl:
        "https://www.amazon.com/s?k=ASRock+X670E+Taichi&tag=yourtag-20",
      specs: "AM5 · DDR5 · ATX · WiFi 6E",
      socket: "AM5",
      formFactor: "ATX",
    },
    {
      id: "mb-3",
      name: "Z790 Aorus Elite",
      brand: "Gigabyte",
      category: "motherboard",
      price: 229,
      amazonUrl:
        "https://www.amazon.com/s?k=Gigabyte+Z790+Aorus+Elite&tag=yourtag-20",
      specs: "LGA1700 · DDR5 · ATX · WiFi 6E",
      socket: "LGA1700",
      formFactor: "ATX",
    },
    {
      id: "mb-4",
      name: "ROG Strix Z790-E",
      brand: "ASUS",
      category: "motherboard",
      price: 449,
      amazonUrl:
        "https://www.amazon.com/s?k=ASUS+ROG+Strix+Z790-E&tag=yourtag-20",
      specs: "LGA1700 · DDR5 · ATX · WiFi 6E",
      socket: "LGA1700",
      formFactor: "ATX",
    },
  ],
  ram: [
    {
      id: "ram-1",
      name: "Vengeance 16GB DDR5-5600",
      brand: "Corsair",
      category: "ram",
      price: 69,
      amazonUrl:
        "https://www.amazon.com/s?k=Corsair+Vengeance+DDR5+5600+16GB&tag=yourtag-20",
      specs: "2×8GB · DDR5-5600 · CL36",
    },
    {
      id: "ram-2",
      name: "Vengeance 32GB DDR5-5600",
      brand: "Corsair",
      category: "ram",
      price: 109,
      amazonUrl:
        "https://www.amazon.com/s?k=Corsair+Vengeance+DDR5+5600+32GB&tag=yourtag-20",
      specs: "2×16GB · DDR5-5600 · CL36",
    },
    {
      id: "ram-3",
      name: "Trident Z5 32GB DDR5-6000",
      brand: "G.Skill",
      category: "ram",
      price: 139,
      amazonUrl:
        "https://www.amazon.com/s?k=GSkill+Trident+Z5+DDR5+6000+32GB&tag=yourtag-20",
      specs: "2×16GB · DDR5-6000 · CL30",
    },
    {
      id: "ram-4",
      name: "Trident Z5 64GB DDR5-6400",
      brand: "G.Skill",
      category: "ram",
      price: 249,
      amazonUrl:
        "https://www.amazon.com/s?k=GSkill+Trident+Z5+DDR5+6400+64GB&tag=yourtag-20",
      specs: "2×32GB · DDR5-6400 · CL32",
    },
  ],
  storage: [
    {
      id: "ssd-1",
      name: "980 Pro 1TB",
      brand: "Samsung",
      category: "storage",
      price: 89,
      amazonUrl:
        "https://www.amazon.com/s?k=Samsung+980+Pro+1TB&tag=yourtag-20",
      specs: "PCIe 4.0 NVMe · 7000MB/s",
    },
    {
      id: "ssd-2",
      name: "980 Pro 2TB",
      brand: "Samsung",
      category: "storage",
      price: 149,
      amazonUrl:
        "https://www.amazon.com/s?k=Samsung+980+Pro+2TB&tag=yourtag-20",
      specs: "PCIe 4.0 NVMe · 7000MB/s",
    },
    {
      id: "ssd-3",
      name: "SN850X 1TB",
      brand: "WD Black",
      category: "storage",
      price: 99,
      amazonUrl:
        "https://www.amazon.com/s?k=WD+Black+SN850X+1TB&tag=yourtag-20",
      specs: "PCIe 4.0 NVMe · 7300MB/s",
    },
    {
      id: "ssd-4",
      name: "SN850X 2TB",
      brand: "WD Black",
      category: "storage",
      price: 169,
      amazonUrl:
        "https://www.amazon.com/s?k=WD+Black+SN850X+2TB&tag=yourtag-20",
      specs: "PCIe 4.0 NVMe · 7300MB/s",
    },
  ],
  psu: [
    {
      id: "psu-1",
      name: "RM650x 650W",
      brand: "Corsair",
      category: "psu",
      price: 99,
      amazonUrl: "https://www.amazon.com/s?k=Corsair+RM650x&tag=yourtag-20",
      specs: "80+ Gold · Fully Modular",
      wattage: 650,
    },
    {
      id: "psu-2",
      name: "RM750x 750W",
      brand: "Corsair",
      category: "psu",
      price: 119,
      amazonUrl: "https://www.amazon.com/s?k=Corsair+RM750x&tag=yourtag-20",
      specs: "80+ Gold · Fully Modular",
      wattage: 750,
    },
    {
      id: "psu-3",
      name: "RM850x 850W",
      brand: "Corsair",
      category: "psu",
      price: 139,
      amazonUrl: "https://www.amazon.com/s?k=Corsair+RM850x&tag=yourtag-20",
      specs: "80+ Gold · Fully Modular",
      wattage: 850,
    },
    {
      id: "psu-4",
      name: "SuperNOVA 1000W",
      brand: "EVGA",
      category: "psu",
      price: 179,
      amazonUrl:
        "https://www.amazon.com/s?k=EVGA+SuperNOVA+1000W&tag=yourtag-20",
      specs: "80+ Platinum · Fully Modular",
      wattage: 1000,
    },
  ],
  case: [
    {
      id: "case-1",
      name: "H510 Flow",
      brand: "NZXT",
      category: "case",
      price: 89,
      amazonUrl: "https://www.amazon.com/s?k=NZXT+H510+Flow&tag=yourtag-20",
      specs: "ATX Mid · Tempered Glass",
      formFactor: "ATX",
    },
    {
      id: "case-2",
      name: "4000D Airflow",
      brand: "Corsair",
      category: "case",
      price: 104,
      amazonUrl:
        "https://www.amazon.com/s?k=Corsair+4000D+Airflow&tag=yourtag-20",
      specs: "ATX Mid · High Airflow",
      formFactor: "ATX",
    },
    {
      id: "case-3",
      name: "O11 Dynamic EVO",
      brand: "Lian Li",
      category: "case",
      price: 149,
      amazonUrl:
        "https://www.amazon.com/s?k=Lian+Li+O11+Dynamic+EVO&tag=yourtag-20",
      specs: "ATX Mid · Dual Chamber · RGB",
      formFactor: "ATX",
    },
    {
      id: "case-4",
      name: "Define 7",
      brand: "Fractal",
      category: "case",
      price: 169,
      amazonUrl:
        "https://www.amazon.com/s?k=Fractal+Design+Define+7&tag=yourtag-20",
      specs: "ATX Full · Silent Optimized",
      formFactor: "ATX",
    },
  ],
  cooler: [
    {
      id: "cool-1",
      name: "Hyper 212 Black",
      brand: "Cooler Master",
      category: "cooler",
      price: 39,
      amazonUrl:
        "https://www.amazon.com/s?k=Cooler+Master+Hyper+212+Black&tag=yourtag-20",
      specs: "Air · 150W TDP support",
    },
    {
      id: "cool-2",
      name: "NH-D15",
      brand: "Noctua",
      category: "cooler",
      price: 99,
      amazonUrl: "https://www.amazon.com/s?k=Noctua+NH-D15&tag=yourtag-20",
      specs: "Air · 250W TDP · Very silent",
    },
    {
      id: "cool-3",
      name: "Kraken X63 280mm",
      brand: "NZXT",
      category: "cooler",
      price: 139,
      amazonUrl: "https://www.amazon.com/s?k=NZXT+Kraken+X63&tag=yourtag-20",
      specs: "AIO 280mm · 300W TDP · RGB",
    },
    {
      id: "cool-4",
      name: "H150i Elite 360mm",
      brand: "Corsair",
      category: "cooler",
      price: 179,
      amazonUrl:
        "https://www.amazon.com/s?k=Corsair+H150i+Elite+360mm&tag=yourtag-20",
      specs: "AIO 360mm · 350W TDP · RGB",
    },
  ],
};

// ─── Meta ─────────────────────────────────────────────────────────────────────
export const META: Record<Category, { label: string; color: string }> = {
  cpu: { label: "Processor", color: "#f97316" },
  gpu: { label: "Graphics Card", color: "#22c55e" },
  motherboard: { label: "Motherboard", color: "#3b82f6" },
  ram: { label: "Memory", color: "#a855f7" },
  storage: { label: "Storage", color: "#eab308" },
  psu: { label: "Power Supply", color: "#ef4444" },
  case: { label: "Case", color: "#06b6d4" },
  cooler: { label: "CPU Cooler", color: "#64748b" },
};
export const ORDER: Category[] = [
  "cpu",
  "gpu",
  "motherboard",
  "ram",
  "storage",
  "psu",
  "case",
  "cooler",
];
export const LOADING_MSGS = [
  "Analyzing your requirements...",
  "Selecting compatible parts...",
  "Optimizing for your budget...",
  "Finalizing your build...",
];

