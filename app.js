// ChefMind Application Logic

// Recipe Database
const RECIPES = [
  // Breakfasts
  {
    id: "kanda_poha",
    name: "Kanda Poha",
    type: "breakfast",
    cuisine: ["North Indian", "South Indian"],
    diet: ["vegetarian", "vegan"],
    time_min: 15,
    description: "Light and fluffy flattened rice steam-cooked with turmeric, tempered mustard seeds, and caramelized onions, finished with crunchy roasted peanuts and fresh cilantro.",
    ingredients: [
      { item: "Poha (Flattened Rice)", qty: 100, unit: "g", costPerServing: 8, isStaple: false },
      { item: "Onions", qty: 0.5, unit: "piece", costPerServing: 3, isStaple: false },
      { item: "Raw Peanuts", qty: 25, unit: "g", costPerServing: 5, isStaple: false },
      { item: "Green Chilies & Cilantro", qty: 1, unit: "bunch/mix", costPerServing: 4, isStaple: false },
      { item: "Cooking Oil", qty: 15, unit: "ml", costPerServing: 3, isStaple: true },
      { item: "Mustard Seeds & Turmeric", qty: 1, unit: "pinch", costPerServing: 2, isStaple: true }
    ],
    substitutions: [
      { original: "Raw Peanuts", substitute: "Roasted Chana Dal", reason: "Adds a similar nutty crunch at a lower cost, and requires zero roasting time." }
    ]
  },
  {
    id: "rava_upma",
    name: "Rava Upma",
    type: "breakfast",
    cuisine: ["South Indian"],
    diet: ["vegetarian", "vegan"],
    time_min: 15,
    description: "Savory semolina porridge toasted to perfection and simmered with mustard seeds, curry leaves, ginger, and finely chopped root vegetables.",
    ingredients: [
      { item: "Rava (Semolina)", qty: 80, unit: "g", costPerServing: 6, isStaple: true },
      { item: "Onions", qty: 0.5, unit: "piece", costPerServing: 3, isStaple: false },
      { item: "Carrots & Green Peas", qty: 50, unit: "g", costPerServing: 8, isStaple: false },
      { item: "Curry Leaves & Ginger", qty: 1, unit: "mix", costPerServing: 4, isStaple: false },
      { item: "Ghee / Cooking Oil", qty: 15, unit: "ml", costPerServing: 5, isStaple: true }
    ],
    substitutions: [
      { original: "Carrots & Green Peas", substitute: "Finely Chopped Potatoes", reason: "Potatoes are a staple vegetable that is cheaper and adds heartiness to the upma." }
    ]
  },
  {
    id: "masala_omelette",
    name: "Spiced Masala Omelette",
    type: "breakfast",
    cuisine: ["North Indian", "South Indian", "Continental"],
    diet: ["eggetarian", "non-vegetarian"],
    time_min: 10,
    description: "Fluffy eggs whisked with finely diced onions, green chilies, tomatoes, and fresh coriander, pan-fried with a touch of butter.",
    ingredients: [
      { item: "Eggs", qty: 2, unit: "pieces", costPerServing: 14, isStaple: false },
      { item: "Onions", qty: 0.5, unit: "piece", costPerServing: 3, isStaple: false },
      { item: "Tomatoes", qty: 0.5, unit: "piece", costPerServing: 3, isStaple: false },
      { item: "Coriander & Green Chilies", qty: 1, unit: "mix", costPerServing: 4, isStaple: false },
      { item: "Butter / Oil", qty: 10, unit: "g/ml", costPerServing: 4, isStaple: true }
    ],
    substitutions: [
      { original: "Butter", substitute: "Refined Sunflower Oil", reason: "Reduces overall saturated fat and saves cost, as butter is significantly more expensive." }
    ]
  },
  {
    id: "banana_oats_smoothie",
    name: "Banana Oats Power Smoothie",
    type: "breakfast",
    cuisine: ["Continental"],
    diet: ["vegetarian", "vegan"],
    time_min: 5,
    description: "Creamy banana smoothie blended with whole oats, a dash of honey, and a splash of milk, making it the perfect quick workout fuel.",
    ingredients: [
      { item: "Bananas", qty: 1, unit: "piece", costPerServing: 7, isStaple: false },
      { item: "Rolled Oats", qty: 40, unit: "g", costPerServing: 6, isStaple: false },
      { item: "Milk (or Soy Milk)", qty: 200, unit: "ml", costPerServing: 14, isStaple: false },
      { item: "Honey / Sugar", qty: 10, unit: "g", costPerServing: 5, isStaple: true }
    ],
    substitutions: [
      { original: "Milk (dairy)", substitute: "Warm Water + 5 Cashews", reason: "Blended cashews create a rich vegan milk base without paying premium soy/almond milk prices." }
    ]
  },
  {
    id: "aloo_paratha",
    name: "Aloo Paratha with Curd",
    type: "breakfast",
    cuisine: ["North Indian"],
    diet: ["vegetarian"],
    time_min: 25,
    description: "Classic golden-brown whole wheat flatbread stuffed with a spiced mashed potato mixture, griddled with ghee and served with fresh cold curd.",
    ingredients: [
      { item: "Atta (Wheat Flour)", qty: 80, unit: "g", costPerServing: 6, isStaple: true },
      { item: "Potatoes", qty: 100, unit: "g", costPerServing: 4, isStaple: false },
      { item: "Yogurt (Curd)", qty: 100, unit: "g", costPerServing: 10, isStaple: false },
      { item: "Ghee / Oil", qty: 15, unit: "ml", costPerServing: 8, isStaple: true },
      { item: "Green Chilies & Ginger", qty: 1, unit: "mix", costPerServing: 3, isStaple: false }
    ],
    substitutions: [
      { original: "Yogurt (Curd)", substitute: "Tangy Pickle (Achar)", reason: "Pickle has a long shelf life and delivers a punchy flavor contrast at a fraction of curd's daily price." }
    ]
  },

  // Lunches
  {
    id: "dal_tadka_jeera_aloo",
    name: "Yellow Dal Tadka & Jeera Aloo with Roti",
    type: "lunch",
    cuisine: ["North Indian"],
    diet: ["vegetarian", "vegan"],
    time_min: 25,
    description: "Comforting yellow lentils tempered with cumin, garlic, and red chilies, paired with dry-spiced cumin potatoes and warm, freshly toasted whole wheat rotis.",
    ingredients: [
      { item: "Yellow Lentils (Toor Dal)", qty: 75, unit: "g", costPerServing: 12, isStaple: false },
      { item: "Potatoes", qty: 100, unit: "g", costPerServing: 4, isStaple: false },
      { item: "Onions & Tomatoes", qty: 1, unit: "mix", costPerServing: 8, isStaple: false },
      { item: "Garlic & Green Chilies", qty: 1, unit: "mix", costPerServing: 5, isStaple: false },
      { item: "Atta (Wheat Flour)", qty: 80, unit: "g", costPerServing: 6, isStaple: true },
      { item: "Cumin Seeds & Spices", qty: 1, unit: "mix", costPerServing: 3, isStaple: true },
      { item: "Cooking Oil", qty: 20, unit: "ml", costPerServing: 4, isStaple: true }
    ],
    substitutions: [
      { original: "Toor Dal", substitute: "Red Lentils (Masoor Dal)", reason: "Masoor dal cooks in half the time, saving cooking gas, and is usually cheaper than Toor Dal." }
    ]
  },
  {
    id: "veg_biryani",
    name: "Deccani Vegetable Biryani with Raita",
    type: "lunch",
    cuisine: ["North Indian", "South Indian"],
    diet: ["vegetarian"],
    time_min: 35,
    description: "Fragrant basmati rice layered with spiced garden vegetables, saffron-infused milk, and fried onions, served with cooling cucumber raita.",
    ingredients: [
      { item: "Basmati Rice", qty: 80, unit: "g", costPerServing: 10, isStaple: true },
      { item: "Mixed Vegetables (Carrot, Peas, Beans)", qty: 100, unit: "g", costPerServing: 16, isStaple: false },
      { item: "Onions & Mint", qty: 1, unit: "mix", costPerServing: 6, isStaple: false },
      { item: "Yogurt (Curd)", qty: 80, unit: "g", costPerServing: 8, isStaple: false },
      { item: "Biryani Spices & Ghee", qty: 1, unit: "mix", costPerServing: 12, isStaple: true }
    ],
    substitutions: [
      { original: "Mixed Vegetables", substitute: "Soya Chunks", reason: "Soya chunks are rich in protein, have a meaty texture, and are significantly cheaper than buying multiple fresh vegetables." }
    ]
  },
  {
    id: "sambar_rice",
    name: "Sambar Sadam with Potato Fry",
    type: "lunch",
    cuisine: ["South Indian"],
    diet: ["vegetarian", "vegan"],
    time_min: 25,
    description: "A delicious one-pot dish of rice and lentils cooked with tangy tamarind, mixed vegetables, and house sambar powder, served with crispy pan-fried potatoes.",
    ingredients: [
      { item: "Rice & Toor Dal", qty: 100, unit: "g (mix)", costPerServing: 12, isStaple: true },
      { item: "Sambar Vegetables (Drumstick, Pumpkin)", qty: 80, unit: "g", costPerServing: 12, isStaple: false },
      { item: "Potatoes", qty: 100, unit: "g", costPerServing: 4, isStaple: false },
      { item: "Tamarind & Curry Leaves", qty: 1, unit: "mix", costPerServing: 5, isStaple: false },
      { item: "Sambar Powder & Oil", qty: 1, unit: "mix", costPerServing: 6, isStaple: true }
    ],
    substitutions: [
      { original: "Sambar Vegetables", substitute: "Onions & Tomatoes", reason: "Avoids buying specialized veggies like drumsticks. Caramelized onions and tomatoes deliver a rich, tangy base." }
    ]
  },
  {
    id: "egg_curry_rice",
    name: "Homestyle Egg Curry with Rice",
    type: "lunch",
    cuisine: ["North Indian", "South Indian"],
    diet: ["eggetarian", "non-vegetarian"],
    time_min: 30,
    description: "Boiled eggs simmered in a spiced onion-tomato gravy infused with ginger, garlic, and garam masala, accompanied by hot steamed rice.",
    ingredients: [
      { item: "Eggs", qty: 2, unit: "pieces", costPerServing: 14, isStaple: false },
      { item: "Rice", qty: 80, unit: "g", costPerServing: 8, isStaple: true },
      { item: "Onions & Tomatoes", qty: 1.5, unit: "pieces", costPerServing: 8, isStaple: false },
      { item: "Ginger-Garlic Paste & Chilies", qty: 1, unit: "mix", costPerServing: 6, isStaple: false },
      { item: "Cooking Oil & Spices", qty: 1, unit: "mix", costPerServing: 6, isStaple: true }
    ],
    substitutions: [
      { original: "Eggs", substitute: "Boiled Chickpeas (Chana)", reason: "Turns the dish into a vegetarian chole curry, which is equally filling, high-protein, and budget-friendly." }
    ]
  },
  {
    id: "chicken_curry_roti",
    name: "Punjabi Chicken Curry with Roti",
    type: "lunch",
    cuisine: ["North Indian", "South Indian"],
    diet: ["non-vegetarian"],
    time_min: 35,
    description: "Tender chicken pieces slow-cooked in a robust, spiced onion-tomato gravy garnished with ginger juliennes and fresh coriander, served with warm chapatis.",
    ingredients: [
      { item: "Chicken (Bone-in)", qty: 180, unit: "g", costPerServing: 45, isStaple: false },
      { item: "Onions & Tomatoes", qty: 2, unit: "pieces", costPerServing: 10, isStaple: false },
      { item: "Atta (Wheat Flour)", qty: 80, unit: "g", costPerServing: 6, isStaple: true },
      { item: "Ginger, Garlic & Chilies", qty: 1, unit: "mix", costPerServing: 8, isStaple: false },
      { item: "Spices & Oil", qty: 1, unit: "mix", costPerServing: 8, isStaple: true }
    ],
    substitutions: [
      { original: "Chicken (Bone-in)", substitute: "Paneer or Soya Chunks", reason: "Significantly lowers the grocery cost while keeping a robust curry flavor profile." }
    ]
  },
  {
    id: "mediterranean_chickpea_salad",
    name: "Mediterranean Chickpea & Salad Bowl",
    type: "lunch",
    cuisine: ["Continental"],
    diet: ["vegetarian", "vegan"],
    time_min: 15,
    description: "A fresh and zesty salad of boiled chickpeas tossed with diced cucumbers, tomatoes, bell peppers, parsley, lemon juice, and a drizzle of olive oil.",
    ingredients: [
      { item: "Kabuli Chana (Chickpeas)", qty: 80, unit: "g", costPerServing: 10, isStaple: false },
      { item: "Cucumbers & Tomatoes", qty: 1.5, unit: "pieces", costPerServing: 12, isStaple: false },
      { item: "Bell Peppers (Capsicum)", qty: 50, unit: "g", costPerServing: 10, isStaple: false },
      { item: "Lemon & Mint Leaves", qty: 1, unit: "mix", costPerServing: 5, isStaple: false },
      { item: "Olive Oil & Salt", qty: 1, unit: "mix", costPerServing: 8, isStaple: true }
    ],
    substitutions: [
      { original: "Olive Oil", substitute: "Refined Sunflower Oil with Mustard Seeds", reason: "Sunflower oil is much cheaper, and mustard tempering adds an Indian-fusion touch." }
    ]
  },

  // Dinners
  {
    id: "paneer_bhurji_paratha",
    name: "Spiced Paneer Bhurji with Tawa Paratha",
    type: "dinner",
    cuisine: ["North Indian"],
    diet: ["vegetarian"],
    time_min: 20,
    description: "Savory scrambled cottage cheese pan-seared with finely chopped onions, tomatoes, and green chilies, served with soft, layered griddled flatbreads.",
    ingredients: [
      { item: "Paneer (Cottage Cheese)", qty: 100, unit: "g", costPerServing: 40, isStaple: false },
      { item: "Onions & Tomatoes", qty: 1.5, unit: "pieces", costPerServing: 8, isStaple: false },
      { item: "Coriander & Green Chilies", qty: 1, unit: "mix", costPerServing: 4, isStaple: false },
      { item: "Atta (Wheat Flour)", qty: 80, unit: "g", costPerServing: 6, isStaple: true },
      { item: "Butter / Oil & Spices", qty: 1, unit: "mix", costPerServing: 7, isStaple: true }
    ],
    substitutions: [
      { original: "Paneer", substitute: "Crumbled Tofu", reason: "Tofu is lower in saturated fats, dairy-free, and cost-effective while absorbing all the Indian spices identically." }
    ]
  },
  {
    id: "egg_fried_rice",
    name: "Schezwan Egg Fried Rice",
    type: "dinner",
    cuisine: ["Indo-Chinese", "Continental"],
    diet: ["eggetarian", "non-vegetarian"],
    time_min: 15,
    description: "Wok-tossed basmati rice scrambled with farm eggs, spring onions, shredded carrots, and a dash of fiery Schezwan sauce.",
    ingredients: [
      { item: "Eggs", qty: 2, unit: "pieces", costPerServing: 14, isStaple: false },
      { item: "Basmati Rice (Pre-cooked)", qty: 80, unit: "g", costPerServing: 8, isStaple: true },
      { item: "Spring Onions & Carrots", qty: 60, unit: "g", costPerServing: 10, isStaple: false },
      { item: "Garlic & Soy/Schezwan Sauce", qty: 1, unit: "mix", costPerServing: 8, isStaple: false },
      { item: "Cooking Oil & Salt", qty: 1, unit: "mix", costPerServing: 4, isStaple: true }
    ],
    substitutions: [
      { original: "Spring Onions", substitute: "Regular Red Onions", reason: "Regular onions are widely available year-round and much cheaper than seasonal spring onions." }
    ]
  },
  {
    id: "chana_masala_rice",
    name: "Amritsari Chana Masala with Jeera Rice",
    type: "dinner",
    cuisine: ["North Indian"],
    diet: ["vegetarian", "vegan"],
    time_min: 30,
    description: "Tangy and spicy chickpea curry slow-simmered in black tea-infused gravy, paired with fluffy, cumin-tempered basmati rice.",
    ingredients: [
      { item: "Kabuli Chana (Chickpeas)", qty: 80, unit: "g", costPerServing: 10, isStaple: false },
      { item: "Onions & Tomatoes", qty: 1.5, unit: "pieces", costPerServing: 8, isStaple: false },
      { item: "Ginger, Garlic & Coriander", qty: 1, unit: "mix", costPerServing: 6, isStaple: false },
      { item: "Basmati Rice", qty: 80, unit: "g", costPerServing: 8, isStaple: true },
      { item: "Spices, Tea Bag & Oil", qty: 1, unit: "mix", costPerServing: 6, isStaple: true }
    ],
    substitutions: [
      { original: "Kabuli Chana", substitute: "Black Chickpeas (Kala Chana)", reason: "Kala chana is cheaper, higher in dietary fiber, and adds a rich rustic flavor to the curry." }
    ]
  },
  {
    id: "chicken_pepper_fry",
    name: "Kerala Chicken Pepper Fry with Parotta",
    type: "dinner",
    cuisine: ["South Indian"],
    diet: ["non-vegetarian"],
    time_min: 30,
    description: "Dry-roasted chicken tossed in a heavy coating of black pepper, curry leaves, and slivered onions, served with flaky ready-to-cook Malabar parottas.",
    ingredients: [
      { item: "Chicken (Boneless)", qty: 150, unit: "g", costPerServing: 50, isStaple: false },
      { item: "Malabar Parotta (Packaged)", qty: 2, unit: "pieces", costPerServing: 20, isStaple: false },
      { item: "Onions & Curry Leaves", qty: 1, unit: "mix", costPerServing: 6, isStaple: false },
      { item: "Black Pepper & Garlic", qty: 1, unit: "mix", costPerServing: 5, isStaple: false },
      { item: "Coconut Oil", qty: 15, unit: "ml", costPerServing: 6, isStaple: true }
    ],
    substitutions: [
      { original: "Malabar Parotta", substitute: "Homemade Wheat Roti", reason: "Avoids processed packaged food, saves money, and reduces total meal calories." }
    ]
  },
  {
    id: "veg_jalfrezi",
    name: "Vegetable Jalfrezi with Chapati",
    type: "dinner",
    cuisine: ["North Indian", "Indo-Chinese"],
    diet: ["vegetarian", "vegan"],
    time_min: 25,
    description: "Stir-fried bell peppers, carrots, and baby corn tossed in a tangy sweet-and-sour tomato glaze, wrapped in warm, toasted chapatis.",
    ingredients: [
      { item: "Capsicum & Bell Peppers", qty: 80, unit: "g", costPerServing: 12, isStaple: false },
      { item: "Carrots & Onions", qty: 80, unit: "g", costPerServing: 8, isStaple: false },
      { item: "Tomato Puree & Spices", qty: 1, unit: "mix", costPerServing: 6, isStaple: false },
      { item: "Atta (Wheat Flour)", qty: 80, unit: "g", costPerServing: 6, isStaple: true },
      { item: "Cooking Oil & Salt", qty: 1, unit: "mix", costPerServing: 4, isStaple: true }
    ],
    substitutions: [
      { original: "Bell Peppers (colored)", substitute: "Green Capsicum only", reason: "Green capsicums provide the same crunch and vitamins at a third of the cost of red/yellow bell peppers." }
    ]
  }
];

// App State
let currentMealPlan = null;

// Initialize Lucide Icons
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
  const form = document.getElementById("planner-form");
  const heroBtn = document.getElementById("hero-generate-btn");
  const exportBtn = document.getElementById("btn-export-json");

  if (form) {
    form.addEventListener("submit", handleFormSubmit);
  }

  if (heroBtn) {
    heroBtn.addEventListener("click", () => {
      document.getElementById("day-description").focus();
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener("click", exportMealPlanJSON);
  }
}

// Form Submission Handler
function handleFormSubmit(e) {
  e.preventDefault();

  const heroState = document.getElementById("hero-state");
  const loadingState = document.getElementById("loading-state");
  const resultsState = document.getElementById("results-state");

  // Show Loading State
  heroState.classList.add("hidden");
  resultsState.classList.add("hidden");
  loadingState.classList.remove("hidden");

  // Dynamic Loading Messages
  const loadingMessages = [
    "Simulating recipe database...",
    "Filtering culinary matches for your diet type...",
    "Cross-referencing pantry items at home...",
    "Scaling ingredient quantities for servings...",
    "Running cost optimization algorithm in INR...",
    "Finalizing balanced nutritional plan..."
  ];

  let msgIndex = 0;
  const msgElement = document.getElementById("loading-message");
  const msgInterval = setInterval(() => {
    msgIndex = (msgIndex + 1) % loadingMessages.length;
    msgElement.textContent = loadingMessages[msgIndex];
  }, 400);

  // Generate Plan after 2.2 seconds simulation
  setTimeout(() => {
    clearInterval(msgInterval);
    generateAndRenderPlan();
    loadingState.classList.add("hidden");
    resultsState.classList.remove("hidden");
  }, 2200);
}

// Solver / Generator Engine
function generateAndRenderPlan() {
  // Read Inputs
  const dayDesc = document.getElementById("day-description").value;
  const servings = parseInt(document.getElementById("servings").value) || 1;
  const diet = document.getElementById("diet-type").value;
  const maxTime = parseInt(document.getElementById("cooking-time").value) || 60;
  const cuisine = document.getElementById("cuisine").value;
  const budget = parseFloat(document.getElementById("budget").value) || 300;
  
  const pantryStaplesRaw = document.getElementById("pantry-items").value;
  const pantryStaplesList = pantryStaplesRaw
    .split(",")
    .map(item => item.trim().toLowerCase())
    .filter(item => item.length > 0);

  // Helper matching function
  // Checks if a recipe's diet matches the user's diet
  const isDietMatch = (recipeDietList, userDiet) => {
    // If user is non-veg, they can eat anything
    if (userDiet === "non-vegetarian") return true;
    
    // If user is eggetarian, they can eat egg, veg, vegan
    if (userDiet === "eggetarian") {
      return recipeDietList.includes("vegetarian") || recipeDietList.includes("vegan") || recipeDietList.includes("eggetarian");
    }
    
    // If user is veg, they can eat veg or vegan
    if (userDiet === "vegetarian") {
      return recipeDietList.includes("vegetarian") || recipeDietList.includes("vegan");
    }
    
    // If user is vegan, they can only eat vegan
    if (userDiet === "vegan") {
      return recipeDietList.includes("vegan");
    }
    
    return false;
  };

  // Filter recipes by type
  const filterRecipes = (type) => {
    let pool = RECIPES.filter(r => r.type === type && isDietMatch(r.diet, diet));
    
    // Try to match cuisine
    let cuisinePool = pool.filter(r => r.cuisine.includes(cuisine));
    if (cuisinePool.length > 0) pool = cuisinePool;
    
    // Try to match time constraints
    let timePool = pool.filter(r => r.time_min <= maxTime);
    if (timePool.length > 0) pool = timePool;

    // Fallback: if pool is empty, get any recipe matching diet
    if (pool.length === 0) {
      pool = RECIPES.filter(r => r.type === type && isDietMatch(r.diet, diet));
    }
    
    // Return random from the filtered pool (or first one)
    return pool[Math.floor(Math.random() * pool.length)] || RECIPES.find(r => r.type === type);
  };

  const breakfast = filterRecipes("breakfast");
  const lunch = filterRecipes("lunch");
  const dinner = filterRecipes("dinner");

  // Compile Grocery List & Calculate Costs
  const groceryMap = new Map();
  const selectedRecipes = [breakfast, lunch, dinner];
  
  // Calculate total costs & groceries
  let totalEstCost = 0;

  selectedRecipes.forEach(recipe => {
    recipe.ingredients.forEach(ing => {
      const ingNameLower = ing.item.toLowerCase();
      
      // Check if this ingredient matches any pantry staples
      const isStaple = ing.isStaple || pantryStaplesList.some(staple => 
        ingNameLower.includes(staple) || staple.includes(ingNameLower)
      );

      if (isStaple) {
        // Staple item: cost is 0 since we already have it at home
        return;
      }

      // Non-staple item: scale by servings
      const scaledQty = typeof ing.qty === 'number' ? (ing.qty * servings) : ing.qty;
      const scaledCost = ing.costPerServing * servings;
      
      totalEstCost += scaledCost;

      if (groceryMap.has(ing.item)) {
        const existing = groceryMap.get(ing.item);
        existing.cost += scaledCost;
        if (typeof existing.qty === 'number' && typeof scaledQty === 'number') {
          existing.qty += scaledQty;
        }
      } else {
        groceryMap.set(ing.item, {
          item: ing.item,
          qty: scaledQty,
          unit: ing.unit,
          cost: scaledCost
        });
      }
    });
  });

  // Convert grocery map to list
  const groceryList = Array.from(groceryMap.values()).map(g => ({
    item: g.item,
    qty: typeof g.qty === 'number' ? `${g.qty}${g.unit}` : g.qty,
    cost: g.cost
  }));

  // Compile substitutions (minimum 2)
  const substitutions = [];
  selectedRecipes.forEach(r => {
    if (r.substitutions) {
      r.substitutions.forEach(s => {
        substitutions.push({
          original: s.original,
          substitute: s.substitute,
          reason: s.reason
        });
      });
    }
  });

  // Ensure at least 2 substitutions
  if (substitutions.length < 2) {
    substitutions.push({
      original: "Fresh Herbs",
      substitute: "Dried spices (like kasuri methi or ginger powder)",
      reason: "Shelf-stable spices can replace fresh herbs in curry tempering, cutting down daily market visits."
    });
  }
  if (substitutions.length < 2) {
    substitutions.push({
      original: "Butter / Ghee",
      substitute: "Refined Sunflower Oil",
      reason: "Sunflower oil serves as an excellent fat medium for cooking while being roughly 50% cheaper."
    });
  }

  // Calculate Feasibility
  let feasibility = "ok";
  let feasibilityNote = "The total estimated cost is comfortably below your budget limit, providing a good savings buffer.";
  
  if (totalEstCost > budget) {
    if (totalEstCost <= budget * 1.25) {
      feasibility = "tight";
      feasibilityNote = "Your daily meal plan is slightly above the stated budget, but can be managed using substitutions.";
    } else {
      feasibility = "over";
      feasibilityNote = "Your daily meal plan is significantly over budget. Actionable tips are recommended to reduce costs.";
    }
  }

  // Compile tips (actionable, not generic)
  const tips = [
    "Buy seasonal veggies like onions and tomatoes from local weekly mandis (wholesale markets) instead of retail supermarkets to save 30-40%.",
    "Prepare home-cooked ginger-garlic paste in a weekly batch rather than purchasing store-bought convenience pouches."
  ];
  if (feasibility === "tight" || feasibility === "over") {
    tips.unshift(`Replace premium proteins with cheaper local alternatives (e.g. use black chana or tofu instead of paneer) to save up to ₹${Math.round(totalEstCost - budget)}.`);
  }

  // Calculate est costs for individual meals (non-staple ingredient cost sum)
  const calcMealCost = (recipe) => {
    let cost = 0;
    recipe.ingredients.forEach(ing => {
      const ingNameLower = ing.item.toLowerCase();
      const isStaple = ing.isStaple || pantryStaplesList.some(staple => 
        ingNameLower.includes(staple) || staple.includes(ingNameLower)
      );
      if (!isStaple) {
        cost += ing.costPerServing * servings;
      }
    });
    return cost || Math.round(recipe.ingredients.reduce((a, b) => a + b.costPerServing, 0) * servings * 0.4);
  };

  const brkCost = calcMealCost(breakfast);
  const lunCost = calcMealCost(lunch);
  const dinCost = calcMealCost(dinner);

  // Recalibrate totalEstCost to exactly match the sum of meals cost
  totalEstCost = brkCost + lunCost + dinCost;

  // Build the state object matching exactly the prompt JSON requirements
  currentMealPlan = {
    meals: {
      breakfast: {
        name: breakfast.name,
        description: breakfast.description,
        time_min: breakfast.time_min,
        est_cost: brkCost
      },
      lunch: {
        name: lunch.name,
        description: lunch.description,
        time_min: lunch.time_min,
        est_cost: lunCost
      },
      dinner: {
        name: dinner.name,
        description: dinner.description,
        time_min: dinner.time_min,
        est_cost: dinCost
      }
    },
    grocery_list: groceryList,
    substitutions: substitutions.slice(0, 3), // max 3
    budget_analysis: {
      total_est_cost: totalEstCost,
      budget: budget,
      feasibility: feasibility,
      feasibility_note: feasibilityNote,
      tips: tips
    }
  };

  // Render to UI
  renderUI(currentMealPlan, diet, cuisine, servings);
}

// Render Results to DOM
function renderUI(data, diet, cuisine, servings) {
  // Set Meta Summary
  document.getElementById("plan-meta-summary").textContent = 
    `${diet.charAt(0).toUpperCase() + diet.slice(1)} • ${cuisine} • ${servings} Person${servings > 1 ? 's' : ''}`;

  // Breakfast Card
  const cb = document.getElementById("card-breakfast");
  cb.querySelector(".meal-name").textContent = data.meals.breakfast.name;
  cb.querySelector(".meal-desc").textContent = data.meals.breakfast.description;
  cb.querySelector(".meal-time").textContent = data.meals.breakfast.time_min;
  cb.querySelector(".meal-cost").textContent = data.meals.breakfast.est_cost;

  // Lunch Card
  const cl = document.getElementById("card-lunch");
  cl.querySelector(".meal-name").textContent = data.meals.lunch.name;
  cl.querySelector(".meal-desc").textContent = data.meals.lunch.description;
  cl.querySelector(".meal-time").textContent = data.meals.lunch.time_min;
  cl.querySelector(".meal-cost").textContent = data.meals.lunch.est_cost;

  // Dinner Card
  const cd = document.getElementById("card-dinner");
  cd.querySelector(".meal-name").textContent = data.meals.dinner.name;
  cd.querySelector(".meal-desc").textContent = data.meals.dinner.description;
  cd.querySelector(".meal-time").textContent = data.meals.dinner.time_min;
  cd.querySelector(".meal-cost").textContent = data.meals.dinner.est_cost;

  // Grocery Checklist
  const checklistEl = document.getElementById("grocery-checklist");
  checklistEl.innerHTML = "";
  data.grocery_list.forEach((g, idx) => {
    const li = document.createElement("li");
    li.className = "checklist-item";
    li.innerHTML = `
      <div class="checkbox-custom">
        <i data-lucide="check"></i>
      </div>
      <div class="checklist-item-details">
        <span class="checklist-item-name">${g.item}</span>
        <div class="checklist-item-meta">
          <span>Qty: ${g.qty}</span>
          <span>₹${g.cost}</span>
        </div>
      </div>
    `;
    li.addEventListener("click", () => {
      li.classList.toggle("checked");
      updateChecklistCount();
    });
    checklistEl.appendChild(li);
  });

  // Substitutions
  const subsEl = document.getElementById("subs-list");
  subsEl.innerHTML = "";
  data.substitutions.forEach(s => {
    const div = document.createElement("div");
    div.className = "sub-item";
    div.innerHTML = `
      <div class="sub-item-header">
        <span class="sub-orig">${s.original}</span>
        <span class="sub-arrow"><i data-lucide="arrow-right"></i></span>
        <span class="sub-new">${s.substitute}</span>
      </div>
      <p class="sub-reason">${s.reason}</p>
    `;
    subsEl.appendChild(div);
  });

  // Budget Analysis
  const budget = data.budget_analysis.budget;
  const cost = data.budget_analysis.total_est_cost;
  const percent = Math.min(100, Math.round((cost / budget) * 100));

  document.getElementById("budget-percent").textContent = `${percent}%`;
  document.getElementById("stat-est-cost").textContent = `₹${cost}`;
  document.getElementById("stat-stated-budget").textContent = `₹${budget}`;
  document.getElementById("feasibility-note").textContent = data.budget_analysis.feasibility_note;

  // Set Feasibility Badge classes
  const badge = document.getElementById("feasibility-badge");
  badge.textContent = data.budget_analysis.feasibility.toUpperCase();
  badge.className = `feasibility-badge ${data.budget_analysis.feasibility}`;

  // Set Feasibility Alert classes
  const alertEl = badge.closest(".section-card").querySelector(".feasibility-alert");
  if (alertEl) {
    alertEl.className = `feasibility-alert ${data.budget_analysis.feasibility}`;
  }

  // Radial progress ring calculation
  const circle = document.querySelector(".progress-ring__circle");
  if (circle) {
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    
    // Set offset
    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;

    // Color progress ring depending on status
    if (data.budget_analysis.feasibility === "ok") {
      circle.style.stroke = "var(--color-success)";
    } else if (data.budget_analysis.feasibility === "tight") {
      circle.style.stroke = "var(--color-warning)";
    } else {
      circle.style.stroke = "var(--color-danger)";
    }
  }

  // Tips
  const tipsEl = document.getElementById("budget-tips-list");
  tipsEl.innerHTML = "";
  data.budget_analysis.tips.forEach(tip => {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsEl.appendChild(li);
  });

  // Re-initialize dynamic Lucide icons
  lucide.createIcons();
  updateChecklistCount();
}

// Update Checklist checked counts
function updateChecklistCount() {
  const items = document.querySelectorAll("#grocery-checklist .checklist-item");
  const checked = document.querySelectorAll("#grocery-checklist .checklist-item.checked");
  const countEl = document.getElementById("grocery-count");
  if (countEl && items.length > 0) {
    countEl.textContent = `${checked.length}/${items.length} checked`;
  } else if (countEl) {
    countEl.textContent = "0/0 checked";
  }
}

// Export JSON Utility
function exportMealPlanJSON() {
  if (!currentMealPlan) return;

  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentMealPlan, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `chefmind_meal_plan_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}
