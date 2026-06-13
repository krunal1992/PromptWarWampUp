/**
 * Recipe dataset for cooking meal planner and todo list application.
 * Contains breakfast, lunch, and dinner options with ingredient pricing and substitutions.
 */

const recipes = [
  // BREAKFASTS
  {
    id: "classic-eggs-toast",
    name: "Classic Eggs & Toast",
    category: "breakfast",
    description: "Simple, protein-packed breakfast with eggs cooked to your liking served on toasted bread.",
    prepTime: 10,
    ingredients: [
      {
        id: "eggs",
        name: "Fresh Eggs",
        quantity: 2,
        unit: "pcs",
        category: "Protein",
        unitPrice: 0.25,
        substitute: {
          name: "Flax Seed Meal",
          unitPrice: 0.15,
          factor: 2,
          unit: "tbsp",
          note: "Vegan alternative (mix with water)"
        }
      },
      {
        id: "bread",
        name: "Whole Wheat Bread",
        quantity: 2,
        unit: "slices",
        category: "Pantry",
        unitPrice: 0.20,
        substitute: {
          name: "Gluten-Free Bread",
          unitPrice: 0.45,
          factor: 1,
          unit: "slices",
          note: "Gluten-free alternative"
        }
      },
      {
        id: "butter",
        name: "Salted Butter",
        quantity: 1,
        unit: "tbsp",
        category: "Dairy",
        unitPrice: 0.10,
        substitute: {
          name: "Olive Oil",
          unitPrice: 0.15,
          factor: 1,
          unit: "tbsp",
          note: "Dairy-free/vegan alternative"
        }
      }
    ],
    steps: [
      "Heat a pan over medium heat with butter (or substitute).",
      "Toast your slices of bread in a toaster or directly on the pan.",
      "Crack eggs into the pan and fry to your desired doneness (sunny-side up, over-easy, or scrambled).",
      "Plate the toast, top with cooked eggs, and season with salt and pepper."
    ]
  },
  {
    id: "berry-oatmeal",
    name: "Berry & Honey Oatmeal",
    category: "breakfast",
    description: "Hearty rolled oats simmered in milk and topped with fresh blueberries and honey.",
    prepTime: 15,
    ingredients: [
      {
        id: "oats",
        name: "Rolled Oats",
        quantity: 0.5,
        unit: "cup",
        category: "Pantry",
        unitPrice: 0.30,
        substitute: {
          name: "Quinoa Flakes",
          unitPrice: 0.60,
          factor: 1,
          unit: "cup",
          note: "Gluten-free alternative"
        }
      },
      {
        id: "milk",
        name: "Whole Milk",
        quantity: 1,
        unit: "cup",
        category: "Dairy",
        unitPrice: 0.25,
        substitute: {
          name: "Almond Milk",
          unitPrice: 0.35,
          factor: 1,
          unit: "cup",
          note: "Dairy-free alternative"
        }
      },
      {
        id: "blueberries",
        name: "Fresh Blueberries",
        quantity: 0.25,
        unit: "cup",
        category: "Produce",
        unitPrice: 2.00,
        substitute: {
          name: "Banana Slices",
          unitPrice: 0.40,
          factor: 1,
          unit: "pcs",
          note: "Budget-friendly swap"
        }
      },
      {
        id: "honey",
        name: "Organic Honey",
        quantity: 1,
        unit: "tbsp",
        category: "Pantry",
        unitPrice: 0.30,
        substitute: {
          name: "Maple Syrup",
          unitPrice: 0.35,
          factor: 1,
          unit: "tbsp",
          note: "Vegan alternative"
        }
      }
    ],
    steps: [
      "In a small saucepan, bring milk (or plant milk) to a gentle simmer.",
      "Stir in the oats, reduce heat to low, and cook for 5-7 minutes until creamy, stirring occasionally.",
      "Transfer cooked oatmeal to a serving bowl.",
      "Top with fresh blueberries and drizzle with honey (or maple syrup)."
    ]
  },
  {
    id: "avocado-toast",
    name: "Avocado Tomato Toast",
    category: "breakfast",
    description: "Mashed ripe avocado on crisp artisanal toast, topped with cherry tomatoes and sea salt.",
    prepTime: 8,
    ingredients: [
      {
        id: "bread",
        name: "Whole Wheat Bread",
        quantity: 2,
        unit: "slices",
        category: "Pantry",
        unitPrice: 0.20,
        substitute: {
          name: "Gluten-Free Bread",
          unitPrice: 0.45,
          factor: 1,
          unit: "slices",
          note: "Gluten-free alternative"
        }
      },
      {
        id: "avocado",
        name: "Ripe Avocado",
        quantity: 1,
        unit: "pcs",
        category: "Produce",
        unitPrice: 1.20,
        substitute: {
          name: "Hummus",
          unitPrice: 0.50,
          factor: 4,
          unit: "tbsp",
          note: "Lower-cost creamy spread alternative"
        }
      },
      {
        id: "tomatoes",
        name: "Cherry Tomatoes",
        quantity: 4,
        unit: "pcs",
        category: "Produce",
        unitPrice: 0.15,
        substitute: {
          name: "Red Onion Slices",
          unitPrice: 0.08,
          factor: 0.25,
          unit: "cup",
          note: "Sharp crunch alternative"
        }
      },
      {
        id: "olive-oil",
        name: "Olive Oil",
        quantity: 0.5,
        unit: "tbsp",
        category: "Pantry",
        unitPrice: 0.15,
        substitute: {
          name: "Butter",
          unitPrice: 0.10,
          factor: 0.5,
          unit: "tbsp",
          note: "Dairy alternative"
        }
      }
    ],
    steps: [
      "Toast bread until golden and crisp.",
      "Cut avocado in half, remove pit, scoop flesh into a bowl, and mash with salt, pepper, and olive oil.",
      "Spread mashed avocado evenly over the toasted bread.",
      "Slice cherry tomatoes in half, arrange on top, and sprinkle with a pinch of flaky sea salt."
    ]
  },

  // LUNCHES
  {
    id: "chickpea-salad",
    name: "Mediterranean Chickpea Salad",
    category: "lunch",
    description: "Refreshing cold salad with chickpeas, cucumbers, crumbled feta, and a light lemon-herb dressing.",
    prepTime: 12,
    ingredients: [
      {
        id: "chickpeas",
        name: "Canned Chickpeas",
        quantity: 1,
        unit: "can",
        category: "Pantry",
        unitPrice: 0.90,
        substitute: {
          name: "Canned Black Beans",
          unitPrice: 0.85,
          factor: 1,
          unit: "can",
          note: "Alternative legume"
        }
      },
      {
        id: "cucumber",
        name: "English Cucumber",
        quantity: 0.5,
        unit: "pcs",
        category: "Produce",
        unitPrice: 0.70,
        substitute: {
          name: "Zucchini (Raw)",
          unitPrice: 0.50,
          factor: 0.5,
          unit: "pcs",
          note: "Firm texture alternative"
        }
      },
      {
        id: "feta",
        name: "Feta Cheese",
        quantity: 2,
        unit: "oz",
        category: "Dairy",
        unitPrice: 0.60,
        substitute: {
          name: "Kalamata Olives",
          unitPrice: 0.45,
          factor: 1.5,
          unit: "oz",
          note: "Vegan / Dairy-free salty element swap"
        }
      },
      {
        id: "olive-oil",
        name: "Olive Oil",
        quantity: 1,
        unit: "tbsp",
        category: "Pantry",
        unitPrice: 0.15,
        substitute: {
          name: "Avocado Oil",
          unitPrice: 0.25,
          factor: 1,
          unit: "tbsp",
          note: "Alternative healthy oil"
        }
      },
      {
        id: "lemon",
        name: "Fresh Lemon",
        quantity: 0.5,
        unit: "pcs",
        category: "Produce",
        unitPrice: 0.40,
        substitute: {
          name: "Apple Cider Vinegar",
          unitPrice: 0.10,
          factor: 1,
          unit: "tbsp",
          note: "Acid swap"
        }
      }
    ],
    steps: [
      "Rinse and drain chickpeas thoroughly.",
      "Dice cucumber into bite-sized cubes.",
      "In a medium salad bowl, combine chickpeas, diced cucumber, and crumbled feta cheese.",
      "Whisk olive oil and lemon juice together, pour over the salad, toss gently, and season with salt, pepper, and dried oregano."
    ]
  },
  {
    id: "chicken-caesar-wrap",
    name: "Chicken Caesar Salad Wrap",
    category: "lunch",
    description: "Grilled chicken strips tossed with crisp Romaine lettuce, Caesar dressing, and Parmesan, wrapped in a tortilla.",
    prepTime: 15,
    ingredients: [
      {
        id: "chicken",
        name: "Chicken Breast",
        quantity: 1,
        unit: "pcs",
        category: "Protein",
        unitPrice: 2.50,
        substitute: {
          name: "Firm Tofu Block",
          unitPrice: 1.20,
          factor: 0.5,
          unit: "block",
          note: "Vegetarian high-protein swap"
        }
      },
      {
        id: "tortillas",
        name: "Flour Tortillas",
        quantity: 2,
        unit: "pcs",
        category: "Pantry",
        unitPrice: 0.35,
        substitute: {
          name: "Large Collard Leaves",
          unitPrice: 0.20,
          factor: 2,
          unit: "leaves",
          note: "Gluten-free/Low-carb wrap option"
        }
      },
      {
        id: "lettuce",
        name: "Romaine Lettuce",
        quantity: 1.5,
        unit: "cups",
        category: "Produce",
        unitPrice: 0.30,
        substitute: {
          name: "Fresh Spinach",
          unitPrice: 0.40,
          factor: 1.5,
          unit: "cups",
          note: "Leafy greens swap"
        }
      },
      {
        id: "caesar-dressing",
        name: "Caesar Dressing",
        quantity: 2,
        unit: "tbsp",
        category: "Pantry",
        unitPrice: 0.25,
        substitute: {
          name: "Hummus & Lemon",
          unitPrice: 0.35,
          factor: 2,
          unit: "tbsp",
          note: "Dairy-free/egg-free alternative"
        }
      },
      {
        id: "parm-cheese",
        name: "Parmesan Cheese",
        quantity: 0.5,
        unit: "oz",
        category: "Dairy",
        unitPrice: 0.45,
        substitute: {
          name: "Nutritional Yeast",
          unitPrice: 0.20,
          factor: 1,
          unit: "tbsp",
          note: "Vegan cheesy substitute"
        }
      }
    ],
    steps: [
      "Season chicken breast with salt, pepper, and garlic powder, and grill in a pan for 6-8 minutes per side until cooked through. Slice into strips.",
      "In a bowl, toss shredded Romaine lettuce, Parmesan, and chicken strips with Caesar dressing.",
      "Warm tortillas in a dry pan for 15 seconds to make them pliable.",
      "Place filling in the center of tortillas, fold in sides, roll tightly, and cut diagonally."
    ]
  },
  {
    id: "tomato-soup-grilled-cheese",
    name: "Tomato Soup & Grilled Cheese",
    category: "lunch",
    description: "Classic comfort food combination of creamy tomato soup served alongside a crispy cheddar grilled cheese sandwich.",
    prepTime: 20,
    ingredients: [
      {
        id: "tomato-soup",
        name: "Canned Tomato Soup",
        quantity: 1,
        unit: "can",
        category: "Pantry",
        unitPrice: 1.30,
        substitute: {
          name: "Vegetable Broth & Tomato Paste",
          unitPrice: 0.80,
          factor: 1,
          unit: "combo",
          note: "Lower-sodium / homemade shortcut alternative"
        }
      },
      {
        id: "bread",
        name: "Whole Wheat Bread",
        quantity: 2,
        unit: "slices",
        category: "Pantry",
        unitPrice: 0.20,
        substitute: {
          name: "Gluten-Free Bread",
          unitPrice: 0.45,
          factor: 1,
          unit: "slices",
          note: "Gluten-free alternative"
        }
      },
      {
        id: "cheddar",
        name: "Cheddar Cheese Slices",
        quantity: 2,
        unit: "slices",
        category: "Dairy",
        unitPrice: 0.35,
        substitute: {
          name: "Vegan Cheddar Slices",
          unitPrice: 0.50,
          factor: 2,
          unit: "slices",
          note: "Dairy-free/vegan alternative"
        }
      },
      {
        id: "butter",
        name: "Salted Butter",
        quantity: 1,
        unit: "tbsp",
        category: "Dairy",
        unitPrice: 0.10,
        substitute: {
          name: "Olive Oil",
          unitPrice: 0.15,
          factor: 1,
          unit: "tbsp",
          note: "Dairy-free/vegan alternative"
        }
      }
    ],
    steps: [
      "Pour tomato soup into a small saucepan and heat over medium-low heat, stirring occasionally, until piping hot.",
      "Butter one side of each bread slice.",
      "Place cheddar cheese slices between the unbuttered sides of the bread.",
      "Grill sandwich in a pan on medium heat until golden brown on both sides (about 3-4 mins per side) and cheese is melted. Serve hot alongside soup."
    ]
  },

  // DINNERS
  {
    id: "salmon-asparagus",
    name: "Garlic Butter Salmon & Asparagus",
    category: "dinner",
    description: "Pan-seared salmon fillet basted in lemon-garlic butter, paired with tender sautéed asparagus spears.",
    prepTime: 22,
    ingredients: [
      {
        id: "salmon",
        name: "Salmon Fillet",
        quantity: 1,
        unit: "pcs",
        category: "Protein",
        unitPrice: 4.80,
        substitute: {
          name: "Firm Tofu Block",
          unitPrice: 1.20,
          factor: 0.5,
          unit: "block",
          note: "Vegetarian budget alternative"
        }
      },
      {
        id: "asparagus",
        name: "Fresh Asparagus",
        quantity: 1,
        unit: "bundle",
        category: "Produce",
        unitPrice: 2.20,
        substitute: {
          name: "Fresh Green Beans",
          unitPrice: 1.10,
          factor: 1,
          unit: "bundle",
          note: "More budget-friendly green vegetable"
        }
      },
      {
        id: "butter",
        name: "Salted Butter",
        quantity: 1.5,
        unit: "tbsp",
        category: "Dairy",
        unitPrice: 0.10,
        substitute: {
          name: "Olive Oil",
          unitPrice: 0.15,
          factor: 1.5,
          unit: "tbsp",
          note: "Dairy-free/vegan alternative"
        }
      },
      {
        id: "garlic",
        name: "Garlic Clove",
        quantity: 2,
        unit: "cloves",
        category: "Produce",
        unitPrice: 0.08,
        substitute: {
          name: "Garlic Powder",
          unitPrice: 0.04,
          factor: 0.5,
          unit: "tsp",
          note: "Pantry alternative"
        }
      },
      {
        id: "lemon",
        name: "Fresh Lemon",
        quantity: 0.5,
        unit: "pcs",
        category: "Produce",
        unitPrice: 0.40,
        substitute: {
          name: "White Wine Vinegar",
          unitPrice: 0.10,
          factor: 1,
          unit: "tbsp",
          note: "Pantry acid alternative"
        }
      }
    ],
    steps: [
      "Trim the woody ends off the asparagus.",
      "Season salmon fillet with salt, pepper, and minced garlic.",
      "Melt butter (or substitute) in a skillet on medium-high heat. Place salmon skin-side down and cook for 4-5 minutes. Flip and cook for another 3-4 minutes.",
      "Push salmon to one side of the skillet, add asparagus and remaining garlic. Sauté asparagus until tender-crisp (approx 4 mins). Squeeze fresh lemon juice over everything before serving."
    ]
  },
  {
    id: "tofu-stirfry",
    name: "Sesame Tofu & Broccoli Stir-Fry",
    category: "dinner",
    description: "Crispy cubes of tofu and fresh broccoli florets tossed in a savory ginger-soy sauce over fluffy white rice.",
    prepTime: 25,
    ingredients: [
      {
        id: "tofu",
        name: "Firm Tofu Block",
        quantity: 0.5,
        unit: "block",
        category: "Protein",
        unitPrice: 1.20,
        substitute: {
          name: "Chicken Breast",
          unitPrice: 2.50,
          factor: 1,
          unit: "pcs",
          note: "Meat-eater alternative"
        }
      },
      {
        id: "broccoli",
        name: "Fresh Broccoli",
        quantity: 1,
        unit: "head",
        category: "Produce",
        unitPrice: 1.10,
        substitute: {
          name: "Fresh Cauliflower",
          unitPrice: 1.00,
          factor: 1,
          unit: "head",
          note: "Cruciferous swap"
        }
      },
      {
        id: "soy-sauce",
        name: "Tamari / Soy Sauce",
        quantity: 2,
        unit: "tbsp",
        category: "Pantry",
        unitPrice: 0.15,
        substitute: {
          name: "Coconut Aminos",
          unitPrice: 0.30,
          factor: 1,
          unit: "tbsp",
          note: "Soy-free alternative"
        }
      },
      {
        id: "rice",
        name: "Jasmine Rice",
        quantity: 1,
        unit: "cup",
        category: "Pantry",
        unitPrice: 0.30,
        substitute: {
          name: "Cauliflower Rice",
          unitPrice: 0.90,
          factor: 1.5,
          unit: "cups",
          note: "Low-carb grain-free alternative"
        }
      },
      {
        id: "sesame-oil",
        name: "Sesame Oil",
        quantity: 1,
        unit: "tbsp",
        category: "Pantry",
        unitPrice: 0.20,
        substitute: {
          name: "Olive Oil",
          unitPrice: 0.15,
          factor: 1,
          unit: "tbsp",
          note: "Standard cooking oil alternative"
        }
      }
    ],
    steps: [
      "Rinse and cook jasmine rice according to package directions.",
      "Press tofu block with paper towels to extract water, then slice into 1-inch cubes.",
      "Cut broccoli head into small, bite-sized florets.",
      "Heat sesame oil in a wok or large pan over medium-high heat. Fry tofu cubes until golden-brown and crispy on all sides (about 8 mins), then remove tofu.",
      "In the same pan, add broccoli florets and 2 tablespoons of water. Cover and steam for 3 minutes. Return tofu, add soy sauce, toss well to glaze, and serve hot over rice."
    ]
  },
  {
    id: "mushroom-pasta",
    name: "Creamy Garlic Mushroom Pasta",
    category: "dinner",
    description: "Al dente penne pasta tossed in a luxurious garlic, parmesan, and heavy cream sauce with sautéed mushrooms.",
    prepTime: 20,
    ingredients: [
      {
        id: "pasta",
        name: "Penne Pasta",
        quantity: 1.5,
        unit: "cups",
        category: "Pantry",
        unitPrice: 0.35,
        substitute: {
          name: "Chickpea Pasta (GF)",
          unitPrice: 0.85,
          factor: 1,
          unit: "cups",
          note: "Gluten-free / high-protein alternative"
        }
      },
      {
        id: "mushrooms",
        name: "Sliced Mushrooms",
        quantity: 1.5,
        unit: "cups",
        category: "Produce",
        unitPrice: 1.20,
        substitute: {
          name: "Sautéed Zucchini Slices",
          unitPrice: 0.60,
          factor: 1,
          unit: "cups",
          note: "Fungus-free/cheaper veggie alternative"
        }
      },
      {
        id: "heavy-cream",
        name: "Heavy Cream",
        quantity: 0.5,
        unit: "cup",
        category: "Dairy",
        unitPrice: 0.80,
        substitute: {
          name: "Unsweetened Coconut Cream",
          unitPrice: 0.90,
          factor: 1,
          unit: "cup",
          note: "Dairy-free/vegan alternative"
        }
      },
      {
        id: "parm-cheese",
        name: "Parmesan Cheese",
        quantity: 0.5,
        unit: "oz",
        category: "Dairy",
        unitPrice: 0.45,
        substitute: {
          name: "Nutritional Yeast",
          unitPrice: 0.20,
          factor: 1,
          unit: "tbsp",
          note: "Vegan cheesy substitute"
        }
      },
      {
        id: "garlic",
        name: "Garlic Clove",
        quantity: 2,
        unit: "cloves",
        category: "Produce",
        unitPrice: 0.08,
        substitute: {
          name: "Garlic Powder",
          unitPrice: 0.04,
          factor: 0.5,
          unit: "tsp",
          note: "Pantry alternative"
        }
      }
    ],
    steps: [
      "Bring a large pot of salted water to a boil, add penne pasta, and cook until al dente. Drain, reserving 1/4 cup pasta water.",
      "While pasta is cooking, sauté sliced mushrooms and minced garlic in a large skillet with a touch of oil/butter for 6-8 minutes until mushrooms are tender and browned.",
      "Reduce heat, stir in heavy cream, and bring to a very gentle simmer for 2 minutes.",
      "Add pasta, grated Parmesan cheese, and a splash of reserved pasta water. Toss for 1-2 minutes until the sauce coats the pasta evenly."
    ]
  }
];

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = { recipes };
} else {
  window.recipes = recipes;
}
