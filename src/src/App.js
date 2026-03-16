import React, { useState } from "react";

const CATEGORIES = [
  { id: "all", label: "Όλα", emoji: "🍽" },
  { id: "kreas", label: "Κρέας", emoji: "🥩" },
  { id: "ladera", label: "Λαδερά", emoji: "🫒" },
  { id: "salates", label: "Σαλάτες", emoji: "🥗" },
  { id: "soupa", label: "Σούπες", emoji: "🍲" },
  { id: "zymariaka", label: "Ζυμαρικά", emoji: "🍝" },
];

const RECIPES = {
  "παστίτσιο": {
    emoji: "🍝", category: "zymariaka",
    desc: "Κλασικό ελληνικό φαγητό με κιμά & μπεσαμέλ",
    prepTime: "30 λεπ", cookTime: "60 λεπ", difficulty: "Μέτρια",
    servingsBase: 6, image: "🥘",
    ingredients: [
      { name: "Μακαρόνια Νο5", qty: 500, unit: "g", priceAB: 1.20, priceSklavenitis: 1.10, priceMymarket: 1.15, calories: 350 },
      { name: "Κιμάς μοσχαρίσιος", qty: 600, unit: "g", priceAB: 5.40, priceSklavenitis: 5.20, priceMymarket: 5.60, calories: 480 },
      { name: "Κρεμμύδι", qty: 2, unit: "τεμ", priceAB: 0.30, priceSklavenitis: 0.25, priceMymarket: 0.30, calories: 40 },
      { name: "Ντομάτες τριμμένες", qty: 400, unit: "g", priceAB: 0.90, priceSklavenitis: 0.85, priceMymarket: 0.95, calories: 60 },
      { name: "Βούτυρο", qty: 100, unit: "g", priceAB: 1.80, priceSklavenitis: 1.70, priceMymarket: 1.90, calories: 720 },
      { name: "Αλεύρι", qty: 100, unit: "g", priceAB: 0.30, priceSklavenitis: 0.25, priceMymarket: 0.30, calories: 360 },
      { name: "Γάλα", qty: 700, unit: "ml", priceAB: 1.10, priceSklavenitis: 1.00, priceMymarket: 1.05, calories: 280 },
      { name: "Κεφαλοτύρι", qty: 150, unit: "g", priceAB: 2.80, priceSklavenitis: 2.60, priceMymarket: 2.90, calories: 570 },
      { name: "Αυγά", qty: 3, unit: "τεμ", priceAB: 0.90, priceSklavenitis: 0.85, priceMymarket: 0.95, calories: 210 },
    ],
    steps: ["Βράζουμε τα μακαρόνια al dente και τα στραγγίζουμε.", "Σοτάρουμε κρεμμύδι, προσθέτουμε κιμά και ντομάτες. Σιγοβράζουμε 20 λεπτά.", "Φτιάχνουμε μπεσαμέλ με βούτυρο, αλεύρι και γάλα. Προσθέτουμε αυγά και τυρί.", "Στρώνουμε σε ταψί: μακαρόνια → κιμά → μακαρόνια → μπεσαμέλ → τυρί.", "Ψήνουμε 180°C για 50 λεπτά μέχρι να ροδίσει."],
  },
  "μουσακάς": {
    emoji: "🍆", category: "kreas",
    desc: "Παραδοσιακός με μελιτζάνες & κιμά",
    prepTime: "40 λεπ", cookTime: "60 λεπ", difficulty: "Μέτρια",
    servingsBase: 6, image: "🥘",
    ingredients: [
      { name: "Μελιτζάνες", qty: 1000, unit: "g", priceAB: 2.00, priceSklavenitis: 1.80, priceMymarket: 2.10, calories: 240 },
      { name: "Κιμάς μοσχαρίσιος", qty: 600, unit: "g", priceAB: 5.40, priceSklavenitis: 5.20, priceMymarket: 5.60, calories: 480 },
      { name: "Κρεμμύδι", qty: 2, unit: "τεμ", priceAB: 0.30, priceSklavenitis: 0.25, priceMymarket: 0.30, calories: 40 },
      { name: "Ντομάτες τριμμένες", qty: 400, unit: "g", priceAB: 0.90, priceSklavenitis: 0.85, priceMymarket: 0.95, calories: 60 },
      { name: "Βούτυρο", qty: 100, unit: "g", priceAB: 1.80, priceSklavenitis: 1.70, priceMymarket: 1.90, calories: 720 },
      { name: "Αλεύρι", qty: 100, unit: "g", priceAB: 0.30, priceSklavenitis: 0.25, priceMymarket: 0.30, calories: 360 },
      { name: "Γάλα", qty: 700, unit: "ml", priceAB: 1.10, priceSklavenitis: 1.00, priceMymarket: 1.05, calories: 280 },
      { name: "Κεφαλοτύρι", qty: 150, unit: "g", priceAB: 2.80, priceSklavenitis: 2.60, priceMymarket: 2.90, calories: 570 },
    ],
    steps: ["Κόβουμε μελιτζάνες, αλατίζουμε 30 λεπτά, σκουπίζουμε και ψήνουμε στον φούρνο.", "Φτιάχνουμε σάλτσα κιμά με κρεμμύδι, ντομάτες και κανέλα.", "Φτιάχνουμε μπεσαμέλ.", "Στρώνουμε: μελιτζάνες → κιμά → μελιτζάνες → μπεσαμέλ → τυρί.", "Ψήνουμε 180°C για 45 λεπτά."],
  },
  "κοτόπουλο φούρνου": {
    emoji: "🍗", category: "kreas",
    desc: "Χρυσαφένιο με πατάτες & λεμόνι",
    prepTime: "20 λεπ", cookTime: "90 λεπ", difficulty: "Εύκολη",
    servingsBase: 4, image: "🍗",
    ingredients: [
      { name: "Κοτόπουλο", qty: 1200, unit: "g", priceAB: 5.50, priceSklavenitis: 5.20, priceMymarket: 5.80, calories: 1080 },
      { name: "Πατάτες", qty: 800, unit: "g", priceAB: 1.20, priceSklavenitis: 1.00, priceMymarket: 1.10, calories: 560 },
      { name: "Ελαιόλαδο", qty: 80, unit: "ml", priceAB: 1.20, priceSklavenitis: 1.10, priceMymarket: 1.30, calories: 700 },
      { name: "Λεμόνι", qty: 2, unit: "τεμ", priceAB: 0.40, priceSklavenitis: 0.35, priceMymarket: 0.40, calories: 40 },
      { name: "Σκόρδο", qty: 4, unit: "σκελ.", priceAB: 0.20, priceSklavenitis: 0.18, priceMymarket: 0.22, calories: 20 },
      { name: "Ρίγανη", qty: 1, unit: "κ.σ.", priceAB: 0.30, priceSklavenitis: 0.25, priceMymarket: 0.30, calories: 5 },
      { name: "Μουστάρδα", qty: 1, unit: "κ.σ.", priceAB: 0.40, priceSklavenitis: 0.35, priceMymarket: 0.45, calories: 15 },
    ],
    steps: ["Προθερμαίνουμε φούρνο 200°C.", "Κόβουμε πατάτες, αλατοπιπερώνουμε, ρίχνουμε ελαιόλαδο και λεμόνι.", "Αλείφουμε κοτόπουλο με μείγμα λαδιού, λεμονιού, μουστάρδας, ρίγανης, σκόρδου.", "Τοποθετούμε κοτόπουλο πάνω στις πατάτες.", "Ψήνουμε 45 λεπ, γυρνάμε πατάτες, άλλα 45 λεπ μέχρι να ροδίσει."],
  },
  "σπαγγέτι μπολονέζ": {
    emoji: "🍝", category: "zymariaka",
    desc: "Κλασική ιταλική σάλτσα κιμά",
    prepTime: "15 λεπ", cookTime: "40 λεπ", difficulty: "Εύκολη",
    servingsBase: 4, image: "🍝",
    ingredients: [
      { name: "Σπαγγέτι", qty: 400, unit: "g", priceAB: 1.00, priceSklavenitis: 0.90, priceMymarket: 1.05, calories: 280 },
      { name: "Κιμάς μοσχαρίσιος", qty: 500, unit: "g", priceAB: 4.50, priceSklavenitis: 4.30, priceMymarket: 4.70, calories: 400 },
      { name: "Ντομάτες τριμμένες", qty: 400, unit: "g", priceAB: 0.90, priceSklavenitis: 0.85, priceMymarket: 0.95, calories: 60 },
      { name: "Κρεμμύδι", qty: 1, unit: "τεμ", priceAB: 0.15, priceSklavenitis: 0.12, priceMymarket: 0.15, calories: 20 },
      { name: "Σκόρδο", qty: 3, unit: "σκελ.", priceAB: 0.20, priceSklavenitis: 0.18, priceMymarket: 0.22, calories: 15 },
      { name: "Παρμεζάνα", qty: 80, unit: "g", priceAB: 2.20, priceSklavenitis: 2.00, priceMymarket: 2.30, calories: 320 },
      { name: "Ελαιόλαδο", qty: 50, unit: "ml", priceAB: 0.80, priceSklavenitis: 0.75, priceMymarket: 0.85, calories: 440 },
    ],
    steps: ["Σοτάρουμε κρεμμύδι και σκόρδο σε λάδι 5 λεπτά.", "Προσθέτουμε κιμά και ροδίζουμε παντού.", "Ρίχνουμε ντομάτες, αλάτι, πιπέρι. Σιγοβράζουμε 30 λεπτά.", "Βράζουμε σπαγγέτι al dente.", "Σερβίρουμε με σάλτσα και παρμεζάνα."],
  },
  "φασολάκια λαδερά": {
    emoji: "🫘", category: "ladera",
    desc: "Παραδοσιακό λαδερό με ντομάτα",
    prepTime: "15 λεπ", cookTime: "50 λεπ", difficulty: "Εύκολη",
    servingsBase: 4, image: "🥘",
    ingredients: [
      { name: "Φασολάκια", qty: 800, unit: "g", priceAB: 2.20, priceSklavenitis: 2.00, priceMymarket: 2.30, calories: 240 },
      { name: "Ντομάτες τριμμένες", qty: 400, unit: "g", priceAB: 0.90, priceSklavenitis: 0.85, priceMymarket: 0.95, calories: 60 },
      { name: "Κρεμμύδι", qty: 1, unit: "τεμ", priceAB: 0.15, priceSklavenitis: 0.12, priceMymarket: 0.15, calories: 20 },
      { name: "Ελαιόλαδο", qty: 100, unit: "ml", priceAB: 1.50, priceSklavenitis: 1.40, priceMymarket: 1.60, calories: 880 },
      { name: "Πατάτες", qty: 400, unit: "g", priceAB: 0.60, priceSklavenitis: 0.50, priceMymarket: 0.55, calories: 280 },
      { name: "Σκόρδο", qty: 2, unit: "σκελ.", priceAB: 0.10, priceSklavenitis: 0.09, priceMymarket: 0.11, calories: 10 },
    ],
    steps: ["Καθαρίζουμε φασολάκια και αφαιρούμε νήματα.", "Σοτάρουμε κρεμμύδι και σκόρδο στο ελαιόλαδο.", "Προσθέτουμε φασολάκια, πατάτες, ντομάτες, αλάτι, λίγο νερό.", "Σιγοβράζουμε σκεπαστά 45 λεπτά μέχρι να μαλακώσουν.", "Σερβίρουμε με φρέσκο ψωμί."],
  },
  "φακές σούπα": {
    emoji: "🍲", category: "soupa",
    desc: "Θρεπτική σούπα με λαχανικά",
    prepTime: "10 λεπ", cookTime: "40 λεπ", difficulty: "Εύκολη",
    servingsBase: 4, image: "🍲",
    ingredients: [
      { name: "Φακές", qty: 400, unit: "g", priceAB: 1.20, priceSklavenitis: 1.10, priceMymarket: 1.25, calories: 1320 },
      { name: "Κρεμμύδι", qty: 1, unit: "τεμ", priceAB: 0.15, priceSklavenitis: 0.12, priceMymarket: 0.15, calories: 20 },
      { name: "Καρότα", qty: 2, unit: "τεμ", priceAB: 0.30, priceSklavenitis: 0.25, priceMymarket: 0.30, calories: 50 },
      { name: "Σκόρδο", qty: 3, unit: "σκελ.", priceAB: 0.15, priceSklavenitis: 0.13, priceMymarket: 0.16, calories: 15 },
      { name: "Ντομάτες τριμμένες", qty: 400, unit: "g", priceAB: 0.90, priceSklavenitis: 0.85, priceMymarket: 0.95, calories: 60 },
      { name: "Ελαιόλαδο", qty: 60, unit: "ml", priceAB: 0.90, priceSklavenitis: 0.85, priceMymarket: 0.95, calories: 528 },
      { name: "Ξίδι", qty: 2, unit: "κ.σ.", priceAB: 0.20, priceSklavenitis: 0.18, priceMymarket: 0.22, calories: 5 },
    ],
    steps: ["Ξεπλένουμε φακές.", "Σοτάρουμε κρεμμύδι, καρότα, σκόρδο 5 λεπτά.", "Προσθέτουμε φακές, ντομάτες και νερό. Βράζουμε.", "Σιγοβράζουμε 30 λεπτά μέχρι να μαλακώσουν οι φακές.", "Αλατοπιπερώνουμε και ρίχνουμε ξίδι στο τέλος."],
  },
  "σαλάτα πολίτικη": {
    emoji: "🥗", category: "salates",
    desc: "Λάχανο, καρότο & dressing ξιδιού",
    prepTime: "20 λεπ", cookTime: "0 λεπ", difficulty: "Εύκολη",
    servingsBase: 4, image: "🥗",
    ingredients: [
      { name: "Λάχανο λευκό", qty: 500, unit: "g", priceAB: 0.80, priceSklavenitis: 0.70, priceMymarket: 0.85, calories: 120 },
      { name: "Καρότα", qty: 3, unit: "τεμ", priceAB: 0.45, priceSklavenitis: 0.40, priceMymarket: 0.50, calories: 75 },
      { name: "Πιπεριά πράσινη", qty: 1, unit: "τεμ", priceAB: 0.50, priceSklavenitis: 0.45, priceMymarket: 0.55, calories: 30 },
      { name: "Σέλινο", qty: 2, unit: "κλ.", priceAB: 0.40, priceSklavenitis: 0.35, priceMymarket: 0.45, calories: 10 },
      { name: "Ελαιόλαδο", qty: 60, unit: "ml", priceAB: 0.90, priceSklavenitis: 0.85, priceMymarket: 0.95, calories: 528 },
      { name: "Ξίδι", qty: 3, unit: "κ.σ.", priceAB: 0.25, priceSklavenitis: 0.22, priceMymarket: 0.28, calories: 8 },
      { name: "Λεμόνι", qty: 1, unit: "τεμ", priceAB: 0.20, priceSklavenitis: 0.18, priceMymarket: 0.22, calories: 20 },
    ],
    steps: ["Κόβουμε λάχανο σε λεπτές λωρίδες.", "Τριμμένα καρότα, κομμένη πιπεριά και σέλινο.", "Ανακατεύουμε όλα τα λαχανικά.", "Φτιάχνουμε dressing: λάδι, ξίδι, λεμόνι, αλάτι, πιπέρι.", "Ρίχνουμε dressing και αφήνουμε 10 λεπτά πριν σερβίρουμε."],
  },
};

const MARKETS = [
  { key: "priceAB", label: "AB Βασιλόπουλος", short: "AB", color: "#e63946" },
  { key: "priceSklavenitis", label: "Σκλαβενίτης", short: "Σκλαβ.", color: "#2a9d8f" },
  { key: "priceMymarket", label: "My Market", short: "My Mkt", color: "#f4a261" },
];

const ORANGE = "#E8873A";
const CREAM = "#FDF6EC";
const DARK = "#1a1a2e";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedMarket, setSelectedMarket] = useState("priceAB");
  const [view, setView] = useState("home"); // home | recipe | steps | cart
  const [activeRecipe, setActiveRecipe] = useState(null);
  const [servings, setServings] = useState(4);
  const [checkedItems, setCheckedItems] = useState({});
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState({});
  const [search, setSearch] = useState("");
  const [cartNotif, setCartNotif] = useState(false);

  const market = MARKETS.find(m => m.key === selectedMarket);
  const recipe = activeRecipe ? RECIPES[activeRecipe] : null;
  const ratio = recipe ? servings / recipe.servingsBase : 1;

  const filtered = Object.entries(RECIPES).filter(([key, r]) => {
    const matchCat = activeCategory === "all" || r.category === activeCategory;
    const matchSearch = key.includes(search.toLowerCase()) || r.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const scaledIngredients = recipe ? recipe.ingredients.map((ing, i) => ({
    ...ing,
    scaledQty: +(ing.qty * ratio).toFixed(1),
    scaledPrice: +(ing[selectedMarket] * ratio).toFixed(2),
    scaledCalories: +(ing.calories * ratio).toFixed(0),
    checked: !!checkedItems[i],
  })) : [];

  const neededIngredients = scaledIngredients.filter((_, i) => !checkedItems[i]);
  const totalCost = neededIngredients.reduce((s, i) => s + i.scaledPrice, 0).toFixed(2);
  const calPerServing = recipe ? Math.round(scaledIngredients.reduce((s, i) => s + i.scaledCalories, 0) / servings) : 0;

  const openRecipe = (key) => {
    setActiveRecipe(key);
    setCheckedItems({});
    setServings(4);
    setView("recipe");
  };

  const addToCart = () => {
    const newItems = neededIngredients.map(ing => ({
      name: ing.name, qty: ing.scaledQty, unit: ing.unit,
      price: ing.scaledPrice, market: market.label, recipe: activeRecipe,
    }));
    setCart(prev => {
      const merged = [...prev];
      newItems.forEach(item => {
        const idx = merged.findIndex(x => x.name === item.name);
        if (idx >= 0) merged[idx] = { ...merged[idx], qty: +(merged[idx].qty + item.qty).toFixed(1), price: +(merged[idx].price + item.price).toFixed(2) };
        else merged.push(item);
      });
      return merged;
    });
    setCartNotif(true);
    setTimeout(() => setCartNotif(false), 2000);
  };

  const cartTotal = cart.reduce((s, i) => s + i.price, 0).toFixed(2);
  const diffColor = { "Εύκολη": "#2a9d8f", "Μέτρια": ORANGE, "Δύσκολη": "#e63946" };

  return (
    <div style={{ maxWidth: 430, margin: "0 auto", minHeight: "100vh", background: CREAM, fontFamily: "'Georgia', serif", position: "relative", overflow: "hidden" }}>

      {/* ── HOME ── */}
      {view === "home" && (
        <div style={{ paddingBottom: 100 }}>
          {/* Header */}
          <div style={{ background: ORANGE, padding: "18px 20px 24px", borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🍳</div>
                <span style={{ color: "#fff", fontSize: 22, fontWeight: 700, letterSpacing: 1 }}>MAGEIREVO</span>
              </div>
              <button onClick={() => setView("cart")} style={{ background: cart.length > 0 ? "#fff" : "rgba(255,255,255,0.3)", border: "none", borderRadius: 12, padding: "8px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: cart.length > 0 ? ORANGE : "#fff", fontWeight: 700, fontSize: 14 }}>
                🛒 {cart.length > 0 ? cart.length : ""}
              </button>
            </div>
            {/* Search */}
            <div style={{ background: "#fff", borderRadius: 14, display: "flex", alignItems: "center", gap: 10, padding: "10px 16px" }}>
              <span style={{ color: "#bbb", fontSize: 16 }}>🔍</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Αναζήτηση συνταγής..."
                style={{ border: "none", outline: "none", flex: 1, fontSize: 14, fontFamily: "inherit", color: DARK, background: "transparent" }} />
            </div>
          </div>

          {/* Market selector */}
          <div style={{ padding: "14px 20px 0", display: "flex", gap: 8 }}>
            {MARKETS.map(m => (
              <button key={m.key} onClick={() => setSelectedMarket(m.key)} style={{
                flex: 1, padding: "7px 4px", borderRadius: 10, border: `2px solid ${selectedMarket === m.key ? m.color : "#e8e0d5"}`,
                background: selectedMarket === m.key ? m.color : "#fff", color: selectedMarket === m.key ? "#fff" : "#888",
                fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s",
              }}>{m.short}</button>
            ))}
          </div>

          {/* Categories */}
          <div style={{ padding: "14px 20px", display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none" }}>
            {CATEGORIES.map(cat => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{
                flexShrink: 0, padding: "8px 14px", borderRadius: 20,
                background: activeCategory === cat.id ? ORANGE : "#fff",
                color: activeCategory === cat.id ? "#fff" : "#666",
                border: `1.5px solid ${activeCategory === cat.id ? ORANGE : "#e8e0d5"}`,
                fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                display: "flex", alignItems: "center", gap: 5,
              }}>
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>

          {/* Section title */}
          <div style={{ padding: "0 20px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: DARK }}>
              {activeCategory === "all" ? "Όλες οι Συνταγές" : CATEGORIES.find(c => c.id === activeCategory)?.label}
            </span>
            <span style={{ fontSize: 12, color: "#aaa" }}>{filtered.length} συνταγές</span>
          </div>

          {/* Recipe cards */}
          <div style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 14 }}>
            {filtered.map(([key, r]) => {
              const totalIngCost = r.ingredients.reduce((s, ing) => s + ing[selectedMarket], 0).toFixed(2);
              const perServing = (totalIngCost / r.servingsBase).toFixed(2);
              return (
                <div key={key} onClick={() => openRecipe(key)}
                  style={{ background: "#fff", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", cursor: "pointer", display: "flex", gap: 0 }}>
                  {/* Image area */}
                  <div style={{ width: 110, background: `linear-gradient(135deg, ${ORANGE}22, ${ORANGE}44)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, flexShrink: 0 }}>
                    {r.emoji}
                  </div>
                  {/* Content */}
                  <div style={{ flex: 1, padding: "14px 14px 14px 12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: DARK, textTransform: "capitalize" }}>{key}</div>
                      <button onClick={e => { e.stopPropagation(); setFavorites(f => ({ ...f, [key]: !f[key] })); }}
                        style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: favorites[key] ? "#e63946" : "#ddd", padding: 0 }}>♥</button>
                    </div>
                    <div style={{ fontSize: 12, color: "#999", marginTop: 3, marginBottom: 10 }}>{r.desc}</div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                      <span style={{ fontSize: 11, color: diffColor[r.difficulty], background: diffColor[r.difficulty] + "18", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>● {r.difficulty}</span>
                      <span style={{ fontSize: 11, color: "#888", background: "#f5f5f5", padding: "2px 8px", borderRadius: 20 }}>⏱ {r.cookTime}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <span style={{ fontSize: 18, fontWeight: 700, color: ORANGE }}>€{perServing}</span>
                        <span style={{ fontSize: 11, color: "#aaa" }}>/μερίδα</span>
                      </div>
                      <div style={{ background: ORANGE, borderRadius: 10, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18 }}>›</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── RECIPE ── */}
      {view === "recipe" && recipe && (
        <div style={{ paddingBottom: 100 }}>
          {/* Hero */}
          <div style={{ background: `linear-gradient(135deg, ${ORANGE}, #d4612a)`, padding: "20px 20px 30px", borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <button onClick={() => setView("home")} style={{ background: "rgba(255,255,255,0.25)", border: "none", borderRadius: 10, padding: "8px 14px", color: "#fff", cursor: "pointer", fontSize: 14 }}>‹ Πίσω</button>
              <button onClick={() => setView("cart")} style={{ background: cart.length > 0 ? "#fff" : "rgba(255,255,255,0.25)", border: "none", borderRadius: 10, padding: "8px 14px", color: cart.length > 0 ? ORANGE : "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700 }}>
                🛒 {cart.length > 0 ? `(${cart.length})` : "Καλάθι"}
              </button>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 72, marginBottom: 8 }}>{recipe.emoji}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#fff", textTransform: "capitalize", marginBottom: 6 }}>{activeRecipe}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginBottom: 16 }}>{recipe.desc}</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
                {[{ l: "Προετ.", v: recipe.prepTime }, { l: "Μαγείρ.", v: recipe.cookTime }, { l: "Δυσκολία", v: recipe.difficulty }].map(x => (
                  <div key={x.l} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{x.v}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>{x.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ padding: "20px 20px 0" }}>
            {/* Stats */}
            <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
              {[
                { l: "Κόστος", v: `€${totalCost}`, c: ORANGE },
                { l: "Ανά μερίδα", v: `€${(totalCost / servings).toFixed(2)}`, c: "#457b9d" },
                { l: "Θερμίδες", v: `${calPerServing}`, sub: "kcal", c: "#e76f51" },
              ].map(s => (
                <div key={s.l} style={{ flex: 1, background: "#fff", borderRadius: 14, padding: "12px 10px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: s.c }}>{s.v}<span style={{ fontSize: 11 }}>{s.sub || ""}</span></div>
                  <div style={{ fontSize: 10, color: "#aaa", marginTop: 2 }}>{s.l}</div>
                </div>
              ))}
            </div>

            {/* Servings + Market */}
            <div style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontSize: 13, color: "#888", fontWeight: 600 }}>ΜΕΡΙΔΕΣ</span>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <button onClick={() => setServings(s => Math.max(1, s - 1))} style={{ width: 28, height: 28, borderRadius: 8, border: "1px solid #eee", background: "#f5f5f5", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                  <span style={{ fontSize: 20, fontWeight: 700, color: DARK, minWidth: 24, textAlign: "center" }}>{servings}</span>
                  <button onClick={() => setServings(s => s + 1)} style={{ width: 28, height: 28, borderRadius: 8, border: "1px solid #eee", background: "#f5f5f5", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {MARKETS.map(m => (
                  <button key={m.key} onClick={() => setSelectedMarket(m.key)} style={{
                    flex: 1, padding: "6px 4px", borderRadius: 8, fontSize: 11, fontWeight: 700,
                    border: `2px solid ${selectedMarket === m.key ? m.color : "#eee"}`,
                    background: selectedMarket === m.key ? m.color + "18" : "#fff",
                    color: selectedMarket === m.key ? m.color : "#aaa", cursor: "pointer", fontFamily: "inherit",
                  }}>{m.short}</button>
                ))}
              </div>
            </div>

            {/* Ingredients */}
            <div style={{ background: "#fff", borderRadius: 14, overflow: "hidden", marginBottom: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div style={{ padding: "14px 16px", borderBottom: "1px solid #f5f0e8", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: DARK }}>Υλικά</span>
                <span style={{ fontSize: 11, color: "#aaa" }}>✓ τσεκάρισε ό,τι έχεις</span>
              </div>
              {scaledIngredients.map((ing, i) => (
                <div key={i} onClick={() => setCheckedItems(p => ({ ...p, [i]: !p[i] }))}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 16px", borderBottom: i < scaledIngredients.length - 1 ? "1px solid #faf5ef" : "none", cursor: "pointer", background: ing.checked ? "#fafafa" : "#fff" }}>
                  <div style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${ing.checked ? "#2a9d8f" : "#ddd"}`, background: ing.checked ? "#2a9d8f" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {ing.checked && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
                  </div>
                  <span style={{ flex: 1, fontSize: 13, color: ing.checked ? "#bbb" : DARK, textDecoration: ing.checked ? "line-through" : "none" }}>{ing.name} <span style={{ color: "#ccc" }}>{ing.scaledQty}{ing.unit}</span></span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: ing.checked ? "#ddd" : market.color }}>€{ing.scaledPrice}</span>
                </div>
              ))}
            </div>

            {Object.values(checkedItems).some(Boolean) && (
              <div style={{ background: "#e8f5e9", borderRadius: 12, padding: "10px 16px", marginBottom: 14, color: "#2e7d32", fontSize: 13 }}>
                💡 Εξοικονομείς <strong>€{scaledIngredients.filter((_, i) => checkedItems[i]).reduce((s, i) => s + i.scaledPrice, 0).toFixed(2)}</strong> με αυτά που έχεις!
              </div>
            )}

            {/* Buttons */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
              <button onClick={() => setView("steps")} style={{ flex: 1, padding: "14px", borderRadius: 14, border: `2px solid ${ORANGE}`, background: "#fff", color: ORANGE, cursor: "pointer", fontSize: 14, fontWeight: 700, fontFamily: "inherit" }}>
                📋 Παρασκευή
              </button>
              <button onClick={() => { addToCart(); }} style={{ flex: 1, padding: "14px", borderRadius: 14, border: "none", background: ORANGE, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700, fontFamily: "inherit" }}>
                🛒 Στο Καλάθι
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── STEPS ── */}
      {view === "steps" && recipe && (
        <div style={{ paddingBottom: 100 }}>
          <div style={{ background: ORANGE, padding: "20px 20px 24px", borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}>
            <button onClick={() => setView("recipe")} style={{ background: "rgba(255,255,255,0.25)", border: "none", borderRadius: 10, padding: "8px 14px", color: "#fff", cursor: "pointer", fontSize: 14, marginBottom: 16 }}>‹ Πίσω</button>
            <div style={{ fontSize: 40, textAlign: "center" }}>{recipe.emoji}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#fff", textAlign: "center", textTransform: "capitalize", marginTop: 8 }}>{activeRecipe}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", textAlign: "center", marginTop: 4 }}>Οδηγίες Παρασκευής</div>
          </div>
          <div style={{ padding: "20px" }}>
            {recipe.steps.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 14, marginBottom: 16, background: "#fff", borderRadius: 16, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: ORANGE, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, flexShrink: 0 }}>{i + 1}</div>
                <p style={{ margin: 0, fontSize: 14, color: "#444", lineHeight: 1.6, paddingTop: 5 }}>{step}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CART ── */}
      {view === "cart" && (
        <div style={{ paddingBottom: 100 }}>
          <div style={{ background: ORANGE, padding: "20px 20px 24px", borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}>
            <button onClick={() => setView("home")} style={{ background: "rgba(255,255,255,0.25)", border: "none", borderRadius: 10, padding: "8px 14px", color: "#fff", cursor: "pointer", fontSize: 14, marginBottom: 16 }}>‹ Πίσω</button>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>🛒 Καλάθι Αγορών</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 4 }}>{market.label}</div>
          </div>
          <div style={{ padding: "20px" }}>
            {cart.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px", color: "#bbb" }}>
                <div style={{ fontSize: 60, marginBottom: 16 }}>🛒</div>
                <div style={{ fontSize: 16, marginBottom: 8 }}>Το καλάθι είναι άδειο</div>
                <button onClick={() => setView("home")} style={{ marginTop: 16, padding: "12px 28px", borderRadius: 12, border: "none", background: ORANGE, color: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 700 }}>Δες Συνταγές</button>
              </div>
            ) : (
              <>
                {cart.map((item, i) => (
                  <div key={i} style={{ background: "#fff", borderRadius: 14, padding: "14px 16px", marginBottom: 10, display: "flex", alignItems: "center", gap: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: DARK }}>{item.name}</div>
                      <div style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>{item.qty} {item.unit} · {item.recipe}</div>
                    </div>
                    <span style={{ fontSize: 15, fontWeight: 700, color: ORANGE }}>€{item.price}</span>
                    <button onClick={() => setCart(c => c.filter((_, j) => j !== i))} style={{ background: "#fee", border: "none", borderRadius: 8, width: 28, height: 28, cursor: "pointer", color: "#e63946", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
                  </div>
                ))}
                <div style={{ background: "#fff", borderRadius: 14, padding: "16px", marginBottom: 16, display: "flex", justifyContent: "space-between", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                  <span style={{ fontSize: 16, fontWeight: 700, color: DARK }}>Σύνολο</span>
                  <span style={{ fontSize: 22, fontWeight: 700, color: ORANGE }}>€{cartTotal}</span>
                </div>
                <button onClick={() => window.open(`https://www.${selectedMarket === "priceAB" ? "ab.gr" : selectedMarket === "priceSklavenitis" ? "sklavenitis.gr" : "mymarket.gr"}/search?q=${encodeURIComponent(cart.map(i => i.name).join(","))}`, "_blank")}
                  style={{ width: "100%", padding: "16px", borderRadius: 14, border: "none", background: ORANGE, color: "#fff", cursor: "pointer", fontSize: 16, fontWeight: 700, fontFamily: "inherit", marginBottom: 10 }}>
                  🚀 Αγορά στο {market.label}
                </button>
                <button onClick={() => setCart([])} style={{ width: "100%", padding: "12px", borderRadius: 14, border: "2px solid #eee", background: "#fff", color: "#aaa", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>
                  🗑 Άδειασμα Καλαθιού
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Bottom Nav */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "#fff", borderTop: "1px solid #f0ebe2", padding: "10px 20px 20px", display: "flex", justifyContent: "space-around", zIndex: 200 }}>
        {[
          { icon: "🏠", label: "Αρχική", v: "home" },
          { icon: "❤️", label: "Αγαπημένα", v: "favorites" },
          { icon: "🛒", label: `Καλάθι${cart.length > 0 ? ` (${cart.length})` : ""}`, v: "cart" },
        ].map(tab => (
          <button key={tab.v} onClick={() => setView(tab.v === "favorites" ? "home" : tab.v)}
            style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span style={{ fontSize: 22 }}>{tab.icon}</span>
            <span style={{ fontSize: 10, color: view === tab.v ? ORANGE : "#bbb", fontWeight: view === tab.v ? 700 : 400 }}>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Cart notification */}
      {cartNotif && (
        <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", background: "#2a9d8f", color: "#fff", padding: "12px 24px", borderRadius: 20, fontSize: 14, fontWeight: 600, zIndex: 300, boxShadow: "0 4px 20px rgba(0,0,0,0.15)" }}>
          ✅ Προστέθηκε στο καλάθι!
        </div>
      )}
    </div>
  );
}
