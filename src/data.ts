
export const ARCHAIX_EVENTS = [
    // Vapor Canopy Period
    { date: -5239, title: "5239 BCE - Vapor Canopy Collapse", description: "Phoenix phenomenon collapses vapor canopy, beginning of Mist civilization", color: "#4a9eff", importance: 5 },
    { date: -4309, title: "4309 BCE - Nemesis X", description: "Approximation of Nemesis X catastrophe", color: "#ff6b6b", importance: 4 },
    { date: -3895, title: "3895 BCE - Great Flood", description: "End of Vapor Canopy Period", color: "#4a9eff", importance: 5 },
    
    // Pre-Flood World
    { date: -3439, title: "3439 BCE - Anunna Civilization", description: "Anunna Civilization in Earth orbit", color: "#87ceeb", importance: 4 },
    { date: -2647, title: "2647 BCE - Phoenix", description: "Phoenix Phenomenon", color: "#ff8c00", importance: 5 },
    { date: -2239, title: "2239 BCE - The Great Flood", description: "End of Pre-Flood World", color: "#4a9eff", importance: 5 },
    
    // Old World Cultures
    { date: -1849, title: "1849 BCE - Nemesis Cataclysm", description: "Mediterranean and Caucasus devastation", color: "#ff6b6b", importance: 4 },
    { date: -1687, title: "1687 BCE - Egyptian Collapse", description: "Collapse of Egyptian Middle Kingdom", color: "#ffd700", importance: 4 },
    { date: -1447, title: "1447 BCE - Phoenix", description: "Destruction of Egyptian cities", color: "#ff8c00", importance: 5 },
    { date: -1411, title: "1411 BCE - Phoenix", description: "Phoenix Phenomenon", color: "#ff8c00", importance: 4 },
    { date: -895, title: "895 BCE - Phoenix", description: "Phoenix Phenomenon", color: "#ff8c00", importance: 4 },
    { date: -713, title: "713 BCE - Phoenix", description: "Beginning of Classical antiquity", color: "#ff8c00", importance: 5 },
    
    // Classical Age
    { date: -687, title: "687 BCE - Vedic Dark Ages", description: "Dark Ages in India begin", color: "#8b4513", importance: 3 },
    { date: -522, title: "522 BCE - Darius I", description: "Darius I becomes king of Persia", color: "#9370db", importance: 3 },
    { date: -499, title: "499 BCE - Phoenix", description: "Phoenix Phenomenon", color: "#ff8c00", importance: 4 },
    { date: -106, title: "106 BCE - Phoenix", description: "Phoenix Phenomenon", color: "#ff8c00", importance: 4 },
    { date: 0, title: "0 - Annus Mundi", description: "Christian Calendar begins", color: "#ffd700", importance: 5 },
    { date: 286, title: "286 CE - Phoenix", description: "Phoenix Phenomenon", color: "#ff8c00", importance: 4 },
    { date: 396, title: "396 CE - Alaric I", description: "Alaric becomes king of Visigoths", color: "#9370db", importance: 3 },
    { date: 476, title: "476 CE - Fall of Rome", description: "End of Western Roman Empire", color: "#dc143c", importance: 5 },
    
    // Dark Ages
    { date: 522, title: "522 CE - Phoenix", description: "Phoenix Phenomenon", color: "#ff8c00", importance: 4 },
    { date: 674, title: "674 CE - Phoenix", description: "Phoenix Phenomenon", color: "#ff8c00", importance: 4 },
    { date: 1040, title: "1040 CE - Medieval Period Begins", description: "End of Dark Ages", color: "#8b4513", importance: 4 },
    
    // Medieval Period
    { date: 1135, title: "1135 CE - Long Count Prophecy", description: "Long Count Calendar prophecy", color: "#9370db", importance: 3 },
    { date: 1229, title: "1229 CE - Phoenix", description: "Phoenix Phenomenon", color: "#ff8c00", importance: 4 },
    { date: 1411, title: "1411 CE - Phoenix", description: "Phoenix Phenomenon", color: "#ff8c00", importance: 4 },
    { date: 1453, title: "1453 CE - Fall of Constantinople", description: "Ottoman conquest", color: "#dc143c", importance: 5 },
    { date: 1560, title: "1560 CE - Modern Era Begins", description: "Beginning of Modern Era", color: "#32cd32", importance: 4 },
    
    // Modern Era
    { date: 1687, title: "1687 CE - Newton's Principia", description: "Newton publishes Principia Mathematica", color: "#4a9eff", importance: 5 },
    { date: 1764, title: "1764 CE - Nemesis", description: "Nemesis Cataclysm", color: "#ff6b6b", importance: 4 },
    { date: 1902, title: "1902 CE - Phoenix (Mt. Pelée)", description: "Eruption of Mount Pelée", color: "#ff8c00", importance: 4 },
    { date: 2040, title: "2040 CE - Phoenix (Predicted)", description: "Phoenix Phenomenon predicted", color: "#ff8c00", importance: 5 },
    { date: 2046, title: "2046 CE - Nemesis X Object", description: "Nemesis X Object inbound", color: "#ff6b6b", importance: 5 }
];

// Event categories for filtering
export const EVENT_CATEGORIES = [
    { name: 'Phoenix', color: '#ff8c00', emoji: '🔥' },
    { name: 'Nemesis', color: '#ff6b6b', emoji: '⚡' },
    { name: 'Flood', color: '#4a9eff', emoji: '🌊' },
    { name: 'Empire Fall', color: '#dc143c', emoji: '🏛️' },
    { name: 'Civilization', color: '#ffd700', emoji: '🌍' },
    { name: 'All Events', color: '#d4af37', emoji: '📅' }
];

// Historical periods for context
export const HISTORICAL_PERIODS = [
    { name: "Vapor Canopy Period", range: [-5239, -3895], color: "#4a9eff" },
    { name: "Pre-Flood World", range: [-3895, -2239], color: "#87ceeb" },
    { name: "Old World Cultures", range: [-2239, -713], color: "#ffd700" },
    { name: "Classical Age", range: [-713, 476], color: "#9370db" },
    { name: "Dark Ages", range: [476, 1040], color: "#8b4513" },
    { name: "Medieval Period", range: [1040, 1560], color: "#6b5b95" },
    { name: "Modern Era", range: [1560, 2046], color: "#32cd32" }
];

// Chat templates
export const CHAT_TEMPLATES = [
    { emoji: "🌊", text: "What was the Great Flood of 2239 BCE?" },
    { emoji: "🔥", text: "Tell me about the Phoenix Phenomenon" },
    { emoji: "🏛️", text: "What happened in 476 CE?" },
    { emoji: "⚡", text: "What is Nemesis X Object?" },
    { emoji: "📅", text: "What will happen in 2040?" }
];
