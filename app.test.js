/**
 * ChefPlan - Test Specifications
 * Contains unit tests for core budget, substitutions, and compile logic.
 */

// Helper assertion function
function assert(condition, message) {
  if (!condition) {
    throw new Error(message || "Assertion failed");
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message || "Assertion failed"} -> Expected: [${expected}], Got: [${actual}]`);
  }
}

// Suite definition
const tests = [
  {
    name: "findRecipeById - matches valid ID",
    run: () => {
      const mockRecipes = [
        { id: "egg-toast", name: "Eggs & Toast" },
        { id: "pasta", name: "Tomato Pasta" }
      ];
      const result = findRecipeById(mockRecipes, "pasta");
      assert(result !== null, "Should return a recipe");
      assertEqual(result.name, "Tomato Pasta", "Should return the correct recipe name");
    }
  },
  {
    name: "findRecipeById - returns null for non-existing ID",
    run: () => {
      const mockRecipes = [
        { id: "egg-toast", name: "Eggs & Toast" }
      ];
      const result = findRecipeById(mockRecipes, "not-found");
      assertEqual(result, null, "Should return null for unknown recipe ID");
    }
  },
  {
    name: "compileGroceryList - aggregates ingredients",
    run: () => {
      const mockRecipes = [
        {
          id: "toast",
          name: "Toast",
          ingredients: [
            { id: "bread", name: "Bread", quantity: 2, unit: "slices", category: "Pantry", unitPrice: 0.10, substitute: null }
          ]
        }
      ];
      const list = compileGroceryList(mockRecipes, ["toast"], {});
      assert(list.Pantry !== undefined, "Pantry category should exist");
      assertEqual(list.Pantry.length, 1, "Should have exactly 1 item in Pantry");
      assertEqual(list.Pantry[0].name, "Bread", "Item name should be Bread");
      assertEqual(list.Pantry[0].quantity, 2, "Bread quantity should be 2");
      assertEqual(list.Pantry[0].cost, 0.20, "Bread cost should be 0.20");
    }
  },
  {
    name: "compileGroceryList - merges duplicate ingredients",
    run: () => {
      const mockRecipes = [
        {
          id: "meal1",
          ingredients: [
            { id: "butter", name: "Butter", quantity: 1, unit: "tbsp", category: "Dairy", unitPrice: 0.15, substitute: null }
          ]
        },
        {
          id: "meal2",
          ingredients: [
            { id: "butter", name: "Butter", quantity: 2, unit: "tbsp", category: "Dairy", unitPrice: 0.15, substitute: null }
          ]
        }
      ];
      const list = compileGroceryList(mockRecipes, ["meal1", "meal2"], {});
      assertEqual(list.Dairy.length, 1, "Should merge identical items in same category");
      assertEqual(list.Dairy[0].quantity, 3, "Merged quantity should be sum (1+2=3)");
      assertEqual(list.Dairy[0].cost, 0.45, "Merged cost should be sum (0.15+0.30=0.45)");
    }
  },
  {
    name: "compileGroceryList - applies substitutions correctly",
    run: () => {
      const mockRecipes = [
        {
          id: "egg-meal",
          ingredients: [
            {
              id: "eggs",
              name: "Eggs",
              quantity: 2,
              unit: "pcs",
              category: "Protein",
              unitPrice: 0.25,
              substitute: {
                name: "Flax Seed Meal",
                unitPrice: 0.15,
                factor: 2,
                unit: "tbsp",
                note: "Vegan swap"
              }
            }
          ]
        }
      ];
      
      // Without substitution
      let list = compileGroceryList(mockRecipes, ["egg-meal"], {});
      assertEqual(list.Protein[0].name, "Eggs", "Should render original ingredient");
      assertEqual(list.Protein[0].quantity, 2, "Should render original quantity");
      assertEqual(list.Protein[0].cost, 0.50, "Cost should be 2 * 0.25 = 0.50");

      // With substitution
      list = compileGroceryList(mockRecipes, ["egg-meal"], { eggs: true });
      assertEqual(list.Protein[0].name, "Flax Seed Meal", "Should render substitute name");
      assertEqual(list.Protein[0].quantity, 4, "Should apply multiplication factor (2 * 2 = 4)");
      assertEqual(list.Protein[0].cost, 0.60, "Cost should be 4 * 0.15 = 0.60");
    }
  },
  {
    name: "calculateTotalGroceryCost - calculates sum correctly",
    run: () => {
      const mockList = {
        Pantry: [{ cost: 1.20 }, { cost: 0.80 }],
        Dairy: [{ cost: 2.50 }]
      };
      const cost = calculateTotalGroceryCost(mockList);
      assertEqual(cost, 4.50, "Should sum all item costs correctly (1.20+0.80+2.50=4.50)");
    }
  },
  {
    name: "evaluateBudget - detects budget feasibility",
    run: () => {
      // Under budget
      let result = evaluateBudget(12.50, 15.00);
      assertEqual(result.isFeasible, true, "Should be feasible if under budget");
      assertEqual(result.remaining, 2.50, "Remaining budget should be correct");
      assertEqual(result.ratio, 83.33333333333334, "Usage ratio should be correct");

      // Over budget
      result = evaluateBudget(18.50, 15.00);
      assertEqual(result.isFeasible, false, "Should not be feasible if over budget");
      assertEqual(result.remaining, -3.50, "Remaining budget should be negative");
    }
  }
];

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = { tests };
} else {
  window.appTests = tests;
}
