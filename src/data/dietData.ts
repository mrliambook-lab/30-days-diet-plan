import { DayPlan } from '../types';

// Helper to generate a recipe
const createRecipe = (name: string, ingredients: string[], steps: string[], calories: number, benefits: string[], prepTime: string) => ({
  name, ingredients, steps, calories, benefits, prepTime
});

export const FULL_DIET_PLAN: DayPlan[] = [
  {
    day: 1,
    morningDrink: createRecipe("Warm Lemon Water", ["1 glass warm water", "1/2 lemon", "1 tsp honey"], ["Squeeze lemon into warm water", "Mix in honey", "Drink on empty stomach"], 25, ["Boosts metabolism", "Improves digestion"], "2 mins"),
    breakfast: createRecipe("Oatmeal Banana Bowl", ["1/2 cup oats", "1 banana sliced", "1 tsp chia seeds", "1 cup skimmed milk"], ["Boil oats in milk until soft", "Add banana slices", "Top with chia seeds"], 320, ["High fiber", "Long-lasting energy"], "10 mins"),
    snack1: createRecipe("Apple & Walnuts", ["1 medium apple", "5 walnut halves"], ["Wash apple", "Enjoy with nuts"], 120, ["Healthy fats", "Vitamin C"], "2 mins"),
    lunch: createRecipe("Grilled Chicken Salad", ["150g chicken breast", "2 cups mixed greens", "1 tbsp olive oil", "Lemon juice"], ["Grill chicken until cooked", "Toss greens with oil and lemon", "Slice chicken and serve over salad"], 420, ["High protein", "Low carb"], "20 mins"),
    snack2: createRecipe("Greek Yogurt", ["150g Greek yogurt", "Handful of blueberries"], ["Mix and enjoy"], 110, ["Probiotics", "Antioxidants"], "2 mins"),
    dinner: createRecipe("Vegetable Stir-fry", ["1 cup broccoli", "1/2 bell pepper", "1/2 cup carrots", "100g tofu"], ["Stir-fry veggies in 1 tsp oil", "Add tofu and soy sauce", "Cook until tender"], 300, ["Dense nutrients", "Easy digestion"], "15 mins"),
    totalCalories: 1295
  },
  {
    day: 2,
    morningDrink: createRecipe("Detox Cucumber Water", ["1 glass water", "5 slices cucumber", "Fresh mint"], ["Add cucumber and mint to water", "Let sit for 5 mins", "Drink fresh"], 10, ["Refreshing", "Hydrating"], "5 mins"),
    breakfast: createRecipe("Avocado Toast with Egg", ["1 slice whole grain bread", "1/2 avocado", "1 poached egg"], ["Toast bread", "Mash avocado on top", "Place egg on avocado"], 310, ["Healthy fats", "Protein"], "8 mins"),
    snack1: createRecipe("Banana & Almonds", ["1 small banana", "10 almonds"], ["Eat together"], 150, ["Potassium", "Energy boost"], "2 mins"),
    lunch: createRecipe("Brown Rice Fish Bowl", ["150g baked fish", "1/2 cup brown rice", "Steamed greens"], ["Combine rice and fish", "Season with herbs"], 420, ["Filling", "Omega-3"], "15 mins"),
    snack2: createRecipe("Protein Smoothie", ["1 scoop protein powder", "1 cup water", "Ice"], ["Blend all together"], 120, ["Muscle recovery"], "2 mins"),
    dinner: createRecipe("Garlic Chicken & Broccoli", ["150g chicken breast", "2 cups broccoli", "Garlic"], ["Sauté chicken with garlic", "Add broccoli and steam"], 300, ["Lean protein", "Fiber"], "15 mins"),
    totalCalories: 1310
  },
  {
    day: 3,
    morningDrink: createRecipe("Green Tea with Honey", ["1 cup green tea", "1 tsp honey"], ["Brew tea", "Stir in honey"], 20, ["Antioxidants", "Metabolism"], "5 mins"),
    breakfast: createRecipe("Greek Yogurt Parfait", ["1 cup Greek yogurt", "1/4 cup granola", "Fresh berries"], ["Layer yogurt, berries, and granola"], 280, ["Probiotics", "Calcium"], "5 mins"),
    snack1: createRecipe("Pear Slices & Nuts", ["1 pear", "5 almonds"], ["Slice pear and eat with nuts"], 110, ["Fiber", "Fullness"], "2 mins"),
    lunch: createRecipe("Turkey Veggie Wrap", ["1 whole wheat tortilla", "100g turkey breast", "Lettuce, tomato"], ["Place turkey and veggies in tortilla", "Wrap tightly"], 380, ["Convenient", "High protein"], "10 mins"),
    snack2: createRecipe("Roasted Chickpeas", ["1/2 cup chickpeas", "Spices"], ["Season and roast until crunchy"], 140, ["Crunchy", "Satisfying"], "20 mins"),
    dinner: createRecipe("Lentil Soup", ["1 cup cooked lentils", "Onion, carrots, celery"], ["Sauté veggies", "Add lentils and broth", "Simmer"], 350, ["Heart healthy", "Plant protein"], "30 mins"),
    totalCalories: 1280
  },
  {
    day: 4,
    morningDrink: createRecipe("Mint Detox Water", ["1 glass water", "5-6 fresh mint leaves"], ["Clean mint", "Muddle in water"], 5, ["Digestive aid"], "2 mins"),
    breakfast: createRecipe("Berry Smoothie Bowl", ["1 cup frozen berries", "1/2 banana", "1/2 cup almond milk"], ["Blend thick", "Top with extra berries"], 290, ["Vitamin rich"], "5 mins"),
    snack1: createRecipe("Orange & Cashews", ["1 orange", "5 cashews"], ["Peel and eat with nuts"], 130, ["Vitamin C", "Magnesium"], "2 mins"),
    lunch: createRecipe("Quinoa Chickpea Salad", ["1/2 cup quinoa", "1/2 cup chickpeas", "Diced veggies"], ["Toss all with lemon dressing"], 410, ["Complete protein"], "15 mins"),
    snack2: createRecipe("Low-fat Cheese Cubes", ["30g low-fat cheese"], ["Eat as is"], 110, ["Calcium", "Protein"], "1 min"),
    dinner: createRecipe("Grilled Salmon & Veggies", ["150g salmon", "Asparagus", "Zucchini"], ["Grill salmon 10 mins", "Grill veggies together"], 390, ["Omega-3", "Lean recovery"], "20 mins"),
    totalCalories: 1335
  },
  {
    day: 5,
    morningDrink: createRecipe("Apple Cider Water", ["1 cup water", "1 tbsp ACV", "Lemon"], ["Mix and drink before meals"], 15, ["Sugar control"], "2 mins"),
    breakfast: createRecipe("Egg White Omelette", ["3 egg whites", "Mushrooms", "Onions"], ["Whisk whites", "Sauté with veggies"], 220, ["Low calorie", "High protein"], "10 mins"),
    snack1: createRecipe("Green Apple", ["1 medium green apple"], ["Clean and eat"], 95, ["Tarts", "Fiber"], "1 min"),
    lunch: createRecipe("Chicken Caesar Wrap", ["100g chicken", "Wrap", "Romaine", "Light dressing"], ["Assemble and wrap"], 430, ["Satisfying"], "12 mins"),
    snack2: createRecipe("Greek Yogurt Shake", ["1 cup yogurt", "1/2 cup water", "Stevia"], ["Shake or blend"], 110, ["Steady energy"], "2 mins"),
    dinner: createRecipe("Zucchini Chicken Noodles", ["1 cup zoodles", "100g chicken", "Pesto"], ["Sauté chicken", "Toss with zoodles and pesto"], 430, ["Low carb"], "15 mins"),
    totalCalories: 1300
  },
  {
    day: 6,
    morningDrink: createRecipe("Lemon Ginger Tea", ["1 cup water", "Lemon", "Ginger"], ["Boil together", "Strain and drink"], 10, ["Immunity"], "5 mins"),
    breakfast: createRecipe("Peanut Butter Toast", ["1 slice whole grain bread", "1 tbsp PB"], ["Toast bread", "Spread PB"], 240, ["Healthy fats"], "3 mins"),
    snack1: createRecipe("Mixed Berries", ["1/2 cup mixed berries"], ["Bowl of berries"], 60, ["Antioxidants"], "2 mins"),
    lunch: createRecipe("Tuna Salad Bowl", ["1 can tuna in water", "Mixed greens", "Corn"], ["Mix tuna with greens and light mayo"], 380, ["Protein dense"], "10 mins"),
    snack2: createRecipe("Walnuts & Raisins", ["5 walnut halves", "1 tbsp raisins"], ["Mix and enjoy"], 150, ["Brain health"], "2 mins"),
    dinner: createRecipe("Vegetable Curry Rice", ["1 cup mix veggies", "Curry sauce", "1/2 cup rice"], ["Cook veggies in sauce", "Serve with rice"], 485, ["Flavorful", "Vitamins"], "25 mins"),
    totalCalories: 1325
  },
  {
    day: 7,
    morningDrink: createRecipe("Warm Cinnamon Water", ["1 cup warm water", "1/2 tsp cinnamon"], ["Stir well", "Drink warm"], 5, ["Blood sugar"], "2 mins"),
    breakfast: createRecipe("Protein Pancakes", ["1/2 banana", "1 egg", "1 tbsp protein powder"], ["Mash banana, add egg and powder", "Cook as pancakes"], 260, ["Fulfilling"], "10 mins"),
    snack1: createRecipe("Banana Slices", ["1 small banana"], ["Slice and eat"], 90, ["Potassium"], "1 min"),
    lunch: createRecipe("Chicken Rice Bowl", ["150g chicken", "1/2 cup rice", "Peas"], ["Sauté chicken and peas", "Serve over rice"], 440, ["Full energy"], "20 mins"),
    snack2: createRecipe("Vanilla Yogurt", ["1 cup low-fat vanilla yogurt"], ["Eat cold"], 150, ["Sweet treat"], "1 min"),
    dinner: createRecipe("Tomato Basil Soup", ["2 tomatoes", "Fresh basil", "Broth"], ["Roast tomatoes", "Blend with basil and broth"], 345, ["Light", "Comforting"], "25 mins"),
    totalCalories: 1290
  },
  {
    day: 8,
    morningDrink: createRecipe("Detox Mint Tea", ["1 cup water", "Mint", "Lime"], ["Brew and squeeze lime"], 10, ["Detox"], "5 mins"),
    breakfast: createRecipe("Berry Protein Smoothie", ["1 scoop protein", "Berries", "Almond milk"], ["Blend till smooth"], 280, ["Recovery"], "5 mins"),
    snack1: createRecipe("Apple & Peanut Butter", ["1 apple", "1 tbsp PB"], ["Slice apple", "Dip and eat"], 190, ["Satisfying"], "3 mins"),
    lunch: createRecipe("Shrimp Quinoa Bowl", ["10 shimps", "1/2 cup quinoa", "Veggies"], ["Sauté shrimps", "Mix with quinoa"], 420, ["Low fat pro"], "15 mins"),
    snack2: createRecipe("Trail Mix", ["Small handful nuts & seeds"], ["Grab and go"], 150, ["Minerals"], "1 min"),
    dinner: createRecipe("Stuffed Bell Peppers", ["2 peppers", "Ground turkey", "Onions"], ["Stuff peppers with turkey", "Bake 25 mins"], 290, ["Nutrient dense"], "35 mins"),
    totalCalories: 1340
  },
  {
    day: 9,
    morningDrink: createRecipe("Honey Lemon Tea", ["1 cup tea", "Honey", "Lemon"], ["Brew and mix"], 25, ["Soothing"], "5 mins"),
    breakfast: createRecipe("Boiled Eggs & Toast", ["2 boiled eggs", "1 slice toast"], ["Boil eggs for 7 mins", "Toast bread"], 260, ["Simple pro"], "10 mins"),
    snack1: createRecipe("Pear & Almonds", ["1 pear", "5 almonds"], ["Eat together"], 120, ["Fiber"], "2 mins"),
    lunch: createRecipe("Mediterranean Chicken Salad", ["100g chicken", "Olives", "Feta", "Greens"], ["Toss all with light vinegrette"], 410, ["Healthy fats"], "15 mins"),
    snack2: createRecipe("Low-fat Yogurt", ["1 cup plain yogurt"], ["Eat cold"], 80, ["Protein"], "1 min"),
    dinner: createRecipe("Baked Sweet Potato Veggies", ["1 sweet potato", "Mixed veggies"], ["Bake potato", "Serve with steamed veggies"], 380, ["Slow carb"], "45 mins"),
    totalCalories: 1275
  },
  {
    day: 10,
    morningDrink: createRecipe("Cucumber Detox Water", ["1 glass water", "Cucumber"], ["Infuse for 5 mins"], 5, ["Hydration"], "5 mins"),
    breakfast: createRecipe("Apple Cinnamon Oats", ["1/2 cup oats", "Apple chunks", "Cinnamon"], ["Cook oats with apple"], 310, ["Warm", "Filling"], "12 mins"),
    snack1: createRecipe("Grapes & Nuts", ["10 grapes", "5 nuts"], ["Snack together"], 130, ["Energy"], "2 mins"),
    lunch: createRecipe("Turkey Rice Bowl", ["100g turkey", "1/2 cup rice", "Carrots"], ["Sauté turkey", "Serve with rice"], 420, ["Balanced"], "20 mins"),
    snack2: createRecipe("Protein Bar", ["1 standard protein bar"], ["Eat as is"], 220, ["On the go"], "1 min"),
    dinner: createRecipe("Garlic Lemon Fish", ["150g white fish", "Garlic", "Lemon"], ["Pan sear fish with garlic/lemon"], 230, ["Light pro"], "15 mins"),
    totalCalories: 1315
  },
  {
    day: 11,
    morningDrink: createRecipe("Warm Herbal Tea", ["1 cup herbal tea", "No sugar"], ["Steep and drink"], 0, ["Relaxing"], "5 mins"),
    breakfast: createRecipe("Mango Yogurt Bowl", ["1 cup yogurt", "1/2 mango diced"], ["Top yogurt with mango"], 240, ["Vitamin A"], "5 mins"),
    snack1: createRecipe("Apple Slices", ["1 medium apple"], ["Eat as is"], 80, ["Fiber"], "1 min"),
    lunch: createRecipe("Chicken Burrito Bowl", ["100g chicken", "Black beans", "Corn", "Greens"], ["Combine everything into a bowl"], 440, ["High fiber"], "15 mins"),
    snack2: createRecipe("Fruit Yogurt", ["1 cup mixed fruit yogurt"], ["Enjoy"], 160, ["Energy"], "1 min"),
    dinner: createRecipe("Vegetable Pasta", ["1 cup whole wheat pasta", "Tomato sauce", "Veggies"], ["Cook pasta", "Mix with sauce and veggies"], 385, ["Comforting"], "20 mins"),
    totalCalories: 1305
  },
  {
    day: 12,
    morningDrink: createRecipe("Ginger Lemon Water", ["1 cup water", "Ginger", "Lemon"], ["Mix and drink"], 10, ["Anti-inflam"], "5 mins"),
    breakfast: createRecipe("Chia Seed Pudding", ["2 tbsp chia seeds", "1 cup almond milk"], ["Mix and let sit overnight"], 240, ["Omega-3s"], "2 mins (+wait)"),
    snack1: createRecipe("Banana & Cashews", ["1 banana", "10 cashews"], ["Snack"], 190, ["Energy"], "2 mins"),
    lunch: createRecipe("Beef Lettuce Wraps", ["100g lean beef", "Lettuce leaves", "Peppers"], ["Cook beef with peppers", "Wrap in lettuce"], 360, ["Keto-ish"], "15 mins"),
    snack2: createRecipe("Roasted Almonds", ["15 almonds"], ["Eat"], 110, ["Fat burning"], "1 min"),
    dinner: createRecipe("Broccoli Soup", ["2 cups broccoli", "1 potato", "Onion"], ["Boil and blend till creamy"], 375, ["Veggie power"], "30 mins"),
    totalCalories: 1285
  },
  {
    day: 13,
    morningDrink: createRecipe("Detox Green Tea", ["1 cup green tea", "Fresh lemon"], ["Brew and drink"], 5, ["Fat oxid"], "5 mins"),
    breakfast: createRecipe("Veggie Sandwich", ["2 slices bread", "Cucumber, tomato, spinach"], ["Layer veggies on bread"], 280, ["Fiber"], "5 mins"),
    snack1: createRecipe("Orange Slices", ["1 orange"], ["Peel and eat"], 65, ["Vitamin C"], "1 min"),
    lunch: createRecipe("Teriyaki Chicken Bowl", ["100g chicken", "Teriyaki sauce", "Broccoli", "1/2 cup rice"], ["Cook and assemble"], 440, ["Taste"], "20 mins"),
    snack2: createRecipe("Greek Yogurt", ["150g Greek yogurt"], ["Eat"], 130, ["Probiotics"], "1 min"),
    dinner: createRecipe("Grilled Tofu Veggies", ["150g tofu", "Mixed veggies"], ["Grill tofu and veggies"], 400, ["Vegan pro"], "20 mins"),
    totalCalories: 1320
  },
  {
    day: 14,
    morningDrink: createRecipe("Mint Lemon Water", ["1 glass water", "Mint", "Lemon"], ["Infuse"], 5, ["Freshness"], "2 mins"),
    breakfast: createRecipe("Banana Almond Smoothie", ["1 banana", "1 cup almond milk", "1 scoop protein"], ["Blend all"], 310, ["Energy"], "5 mins"),
    snack1: createRecipe("Green Apple", ["1 medium green apple"], ["Eat"], 80, ["Tartness"], "1 min"),
    lunch: createRecipe("Spinach Chicken Pasta", ["100g chicken", "Spinach", "1/2 cup pasta"], ["Cook chicken", "Mix with spinach and pasta"], 430, ["Fueling"], "20 mins"),
    snack2: createRecipe("Mixed Nuts", ["Handful mixed nuts"], ["Grab and eat"], 160, ["Varied nutrients"], "1 min"),
    dinner: createRecipe("Cauliflower Rice Stir Fry", ["2 cups cauliflower rice", "Veggies", "Egg"], ["Stir fry rice with veggies and egg"], 310, ["Low calorie"], "15 mins"),
    totalCalories: 1295
  },
  {
    day: 15,
    morningDrink: createRecipe("Herbal Detox Tea", ["1 cup herbal tea"], ["Brew"], 0, ["Calm"], "5 mins"),
    breakfast: createRecipe("Scrambled Eggs & Avocado", ["2 eggs", "1/2 avocado"], ["Scramble eggs", "Serve with sliced avocado"], 340, ["Long satiety"], "10 mins"),
    snack1: createRecipe("Berry Bowl", ["1 cup berries"], ["Eat fresh"], 70, ["Fibre"], "2 mins"),
    lunch: createRecipe("Chicken Taco Salad", ["100g chicken", "Lettuce", "Tomato", "Salsa"], ["Mix in bowl"], 380, ["Mexican flavor"], "15 mins"),
    snack2: createRecipe("Protein Shake", ["1 scoop protein", "Water"], ["Shake"], 120, ["Quick amino"], "2 mins"),
    dinner: createRecipe("Minestrone Soup", ["1 cup veggie soup", "Italian herbs"], ["Heat and serve"], 420, ["Filling"], "10 mins"),
    totalCalories: 1330
  },
  {
    day: 16,
    morningDrink: createRecipe("Warm Ginger Tea", ["1 cup tea", "Fresh ginger"], ["Brew and drink"], 10, ["Digestion"], "5 mins"),
    breakfast: createRecipe("Blueberry Oatmeal", ["1/2 cup oats", "Blueberries"], ["Cook oats", "Add berries"], 280, ["Antiox"], "12 mins"),
    snack1: createRecipe("Banana & Walnuts", ["1 small banana", "5 walnuts"], ["Snack"], 180, ["Energy"], "2 mins"),
    lunch: createRecipe("Grilled Turkey Burger", ["100g turkey patty", "No bun", "Large salad"], ["Grill patty", "Serve with salad"], 360, ["Protein"], "15 mins"),
    snack2: createRecipe("Pumpkin Seeds", ["Handful pumpkin seeds"], ["Eat"], 140, ["Zinc rich"], "1 min"),
    dinner: createRecipe("Baked Cod Fish", ["150g cod", "Steamed greens"], ["Bake cod for 12 mins"], 330, ["Very lean"], "20 mins"),
    totalCalories: 1300
  },
  {
    day: 17,
    morningDrink: createRecipe("Honey Mint Water", ["1 cup water", "Honey", "Mint"], ["Mix and drink"], 25, ["Refreshing"], "5 mins"),
    breakfast: createRecipe("Fruit Salad Bowl", ["1 cup mixed fruit slices"], ["Chop and mix"], 160, ["Enzymes"], "10 mins"),
    snack1: createRecipe("Apple & Cashews", ["1 apple", "10 cashews"], ["Snack"], 190, ["Crave control"], "3 mins"),
    lunch: createRecipe("Chicken Hummus Wrap", ["100g chicken", "Hummus", "Wrap"], ["Spread hummus, add chicken, wrap"], 410, ["Healthy fats"], "10 mins"),
    snack2: createRecipe("Vanilla Yogurt", ["1 cup low-fat yogurt"], ["Eat"], 140, ["Probiotics"], "1 min"),
    dinner: createRecipe("Vegetable Stew", ["Large bowl veggie stew"], ["Simmer and serve"], 355, ["Warming"], "45 mins"),
    totalCalories: 1280
  },
  {
    day: 18,
    morningDrink: createRecipe("Lemon Detox Tea", ["1 cup lemon tea"], ["Brew"], 5, ["Cleansing"], "5 mins"),
    breakfast: createRecipe("Spinach Smoothie", ["1 cup spinach", "1/2 banana", "Protein"], ["Blend"], 260, ["Glow"], "5 mins"),
    snack1: createRecipe("Orange & Almonds", ["1 orange", "5 almonds"], ["Snack"], 100, ["Defense"], "2 mins"),
    lunch: createRecipe("Salmon Rice Bowl", ["150g salmon", "1/2 cup rice", "Asparagus"], ["Grill salmon", "Serve with rice"], 480, ["Brain health"], "25 mins"),
    snack2: createRecipe("Trail Mix", ["Small handful trail mix"], ["Snack"], 160, ["Portion control"], "1 min"),
    dinner: createRecipe("Chicken Vegetable Soup", ["1 cup chicken soup", "Lots of veggies"], ["Simmer all together"], 320, ["Low cal bulk"], "30 mins"),
    totalCalories: 1325
  },
  {
    day: 19,
    morningDrink: createRecipe("Green Herbal Tea", ["1 cup green tea"], ["Brew"], 0, ["Metabolism"], "5 mins"),
    breakfast: createRecipe("Egg Muffins", ["2 eggs", "Chopped spinach", "Bake in tray"], ["Mix and bake 15 mins"], 240, ["Meal prep"], "20 mins"),
    snack1: createRecipe("Grapes & Nuts", ["10 grapes", "5 nuts"], ["Snack"], 130, ["Energy"], "2 mins"),
    lunch: createRecipe("Quinoa Chickpea Bowl", ["1/2 cup quinoa", "1/2 cup chickpeas", "Peppers"], ["Mix and serve"], 410, ["Fiber"], "15 mins"),
    snack2: createRecipe("Low-fat Yogurt", ["1 cup yogurt"], ["Eat"], 80, ["Calcium"], "1 min"),
    dinner: createRecipe("Turkey Meatballs", ["100g turkey meatballs", "Zucchini noodles"], ["Bake meatballs", "Serve with zoodles"], 430, ["Lean meats"], "25 mins"),
    totalCalories: 1290
  },
  {
    day: 20,
    morningDrink: createRecipe("Cinnamon Detox Water", ["1 cup water", "Cinnamon stick"], ["Let sit and drink"], 5, ["Flavor"], "5 mins"),
    breakfast: createRecipe("Cottage Cheese Bowl", ["1 cup cottage cheese", "Pineapple"], ["Mix together"], 280, ["Casein protein"], "5 mins"),
    snack1: createRecipe("Banana Slices", ["1 small banana"], ["Eat"], 90, ["Energy boost"], "1 min"),
    lunch: createRecipe("Chicken Fajita Bowl", ["100g chicken", "Peppers", "Onion", "No wrap"], ["Sauté everything together"], 390, ["Tex-mex style"], "20 mins"),
    snack2: createRecipe("Mixed Seeds", ["1 tbsp pumpkin/sunflower seeds"], ["Grab and eat"], 110, ["Magnesium"], "1 min"),
    dinner: createRecipe("Grilled Veggie Plate", ["Assorted grilled veggies", "Olive oil"], ["Grill veggies with oil and herbs"], 435, ["Phytonutrients"], "20 mins"),
    totalCalories: 1310
  },
  {
    day: 21,
    morningDrink: createRecipe("Warm Lemon Tea", ["1 cup tea with lemon"], ["Brew"], 5, ["Refreshing"], "5 mins"),
    breakfast: createRecipe("Strawberry Oats", ["1/2 cup oats", "Sliced strawberries"], ["Cook oats", "Add berries"], 270, ["Fibre"], "12 mins"),
    snack1: createRecipe("Green Apple", ["1 medium apple"], ["Eat"], 80, ["Detoxify"], "1 min"),
    lunch: createRecipe("Avocado Chicken Salad", ["100g chicken", "1/2 avocado", "Greens"], ["Mash avocado as dressing"], 420, ["Good fats"], "15 mins"),
    snack2: createRecipe("Protein Yogurt", ["1 cup Greek yogurt plus protein shake mix"], ["Whisk and eat"], 180, ["Muscle mass"], "2 mins"),
    dinner: createRecipe("Mushroom Soup", ["2 cups mushrooms", "1 onion", "Light cream"], ["Sauté, boil, blend"], 315, ["Umami"], "30 mins"),
    totalCalories: 1270
  },
  {
    day: 22,
    morningDrink: createRecipe("Mint Ginger Tea", ["1 cup ginger tea with mint"], ["Brew"], 10, ["Digestive"], "5 mins"),
    breakfast: createRecipe("Protein Smoothie", ["1 scoop whey", "1 cup almond milk", "Spinach"], ["Blend"], 220, ["Low carb"], "5 mins"),
    snack1: createRecipe("Orange Slices", ["1 orange"], ["Eat"], 65, ["Vitamin C"], "2 mins"),
    lunch: createRecipe("Brown Rice Shrimp Bowl", ["10 shimps", "1/2 cup rice", "Peas"], ["Sauté shrimp", "Combine with rice"], 450, ["Seafood boost"], "20 mins"),
    snack2: createRecipe("Cashews & Raisins", ["5 cashews", "1 tbsp raisins"], ["Mix"], 140, ["Iron boost"], "1 min"),
    dinner: createRecipe("Spinach Stuffed Chicken", ["150g chicken", "Spinach", "Feta"], ["Stuff chicken and bake 25 mins"], 460, ["Premium meal"], "35 mins"),
    totalCalories: 1345
  },
  {
    day: 23,
    morningDrink: createRecipe("Green Detox Water", ["1 glass water", "Chlorophyll drops"], ["Mix and drink"], 5, ["Chlorophyll"], "1 min"),
    breakfast: createRecipe("Egg Veggie Wrap", ["1 egg", "Handful greens", "Whole grain wrap"], ["Cook egg, fold into wrap with greens"], 290, ["Handheld"], "10 mins"),
    snack1: createRecipe("Berry Mix", ["1 cup blueberries"], ["Wash and eat"], 80, ["Energy"], "2 mins"),
    lunch: createRecipe("Mediterranean Quinoa Salad", ["1/2 cup quinoa", "Feta", "Olives"], ["Toss together"], 410, ["Healthy heart"], "15 mins"),
    snack2: createRecipe("Low-fat Milk", ["1 cup skimmed milk"], ["Drink"], 90, ["Hydration"], "1 min"),
    dinner: createRecipe("Vegetable Chili", ["1 cup veggie chili", "Beans", "Peppers"], ["Simmer all beans/veg in tomato"], 420, ["Spicy boost"], "40 mins"),
    totalCalories: 1295
  },
  {
    day: 24,
    morningDrink: createRecipe("Lemon Honey Water", ["1 cup water", "Lemon", "Honey"], ["Mix well"], 25, ["Soothe"], "2 mins"),
    breakfast: createRecipe("Banana Peanut Smoothie", ["1 banana", "1 tbsp PB", "Milk"], ["Blend"], 330, ["Classic"], "5 mins"),
    snack1: createRecipe("Apple & Almonds", ["1 apple", "5 almonds"], ["Snack"], 120, ["Fullness"], "2 mins"),
    lunch: createRecipe("Turkey Spinach Sandwich", ["2 slices bread", "Turkey", "Spinach"], ["Assemble"], 360, ["Fulfilling"], "5 mins"),
    snack2: createRecipe("Protein Cookies", ["2 homemade oat protein cookies"], ["Eat"], 180, ["Smart treat"], "1 min"),
    dinner: createRecipe("Garlic Butter Salmon", ["150g salmon", "1 tsp garlic butter"], ["Pan sear salmon with butter"], 290, ["Omega rich"], "15 mins"),
    totalCalories: 1305
  },
  {
    day: 25,
    morningDrink: createRecipe("Warm Green Tea", ["1 cup hot green tea"], ["Brew"], 0, ["EGCG boost"], "5 mins"),
    breakfast: createRecipe("Yogurt Berry Bowl", ["1 cup yogurt", "Mixed berries"], ["Top yogurt with berries"], 210, ["Probiotics"], "5 mins"),
    snack1: createRecipe("Pear Slices", ["1 pear"], ["Clean and eat"], 90, ["Digestion"], "2 mins"),
    lunch: createRecipe("Chicken Veggie Pasta", ["100g chicken", "Pasta", "Peas"], ["Sauté all with garlic"], 440, ["Work energy"], "20 mins"),
    snack2: createRecipe("Greek Yogurt", ["150g plain yogurt"], ["Eat"], 120, ["Protein load"], "1 min"),
    dinner: createRecipe("Pumpkin Soup", ["2 cups roast pumpkin", "Onion", "Spice"], ["Blend roast pumpkin with broth"], 425, ["Seasonal"], "30 mins"),
    totalCalories: 1285
  },
  {
    day: 26,
    morningDrink: createRecipe("Mint Herbal Water", ["1 cup fresh mint water"], ["Muddle"], 5, ["Freshness"], "2 mins"),
    breakfast: createRecipe("Healthy French Toast", ["1 slice whole grain", "Egg white dip"], ["Dip and grill toast"], 270, ["Protein breakfast"], "12 mins"),
    snack1: createRecipe("Banana & Peanut Butter", ["1 small banana", "1 tbsp PB"], ["Dip banana in PB"], 210, ["High satiety"], "3 mins"),
    lunch: createRecipe("Grilled Chicken Tacos", ["2 small corn tortillas", "100g chicken", "Cabbage"], ["Cabbage as crunch"], 380, ["Fun lunch"], "15 mins"),
    snack2: createRecipe("Mixed Nuts", ["Handful mixed nuts"], ["Snack"], 160, ["Steady amino"], "1 min"),
    dinner: createRecipe("Tofu Stir Fry", ["150g tofu", "Snap peas", "Soy sauce"], ["Quick stir fry over high heat"], 310, ["Light sleep"], "12 mins"),
    totalCalories: 1335
  },
  {
    day: 27,
    morningDrink: createRecipe("Detox Herbal Tea", ["1 cup herbal brew"], ["Brew"], 0, ["Metabolism"], "5 mins"),
    breakfast: createRecipe("Green Detox Smoothie", ["Spinach", "Apple", "Lemon"], ["Blend everything green"], 170, ["Detoxify"], "5 mins"),
    snack1: createRecipe("Apple Slices", ["1 medium apple"], ["Eat"], 80, ["Fullness"], "2 mins"),
    lunch: createRecipe("Rice & Grilled Fish", ["1/2 cup rice", "150g fish"], ["Serve grill fish over rice"], 460, ["Quality lean"], "20 mins"),
    snack2: createRecipe("Low-fat Yogurt", ["1 cup plain yogurt"], ["Enjoy"], 90, ["Probiotics"], "1 min"),
    dinner: createRecipe("Veggie Omelette", ["2 eggs", "Assorted chopped veggies"], ["Whisk and cook"], 490, ["Simple prep"], "10 mins"),
    totalCalories: 1290
  },
  {
    day: 28,
    morningDrink: createRecipe("Warm Cinnamon Tea", ["1 cup tea", "Cinnamon"], ["Brew together"], 5, ["Warming"], "5 mins"),
    breakfast: createRecipe("Apple Peanut Oats", ["1/2 cup oats", "Apple chunks", "PB"], ["Cook oats with apple and swirl PB"], 340, ["Perfect start"], "15 mins"),
    snack1: createRecipe("Berry Bowl", ["1 cup berries mixed"], ["Wash and enjoy"], 75, ["High fibre"], "2 mins"),
    lunch: createRecipe("Chicken Avocado Wrap", ["100g chicken", "1/2 avocado", "Wrap"], ["Smear avocado inside, add chicken"], 450, ["Rich nutrition"], "10 mins"),
    snack2: createRecipe("Roasted Chickpeas", ["1/2 cup spicy chickpeas"], ["Snack"], 110, ["Low GI"], "2 mins"),
    dinner: createRecipe("Thai Vegetable Soup", ["1 bowl spicy red curry veg soup"], ["Simmer and serve"], 340, ["Flavor punch"], "30 mins"),
    totalCalories: 1320
  },
  {
    day: 29,
    morningDrink: createRecipe("Ginger Detox Water", ["1 glass ginger infused water"], ["Slices ginger"], 5, ["Fat oxid"], "5 mins"),
    breakfast: createRecipe("Protein Yogurt Bowl", ["1 cup yogurt", "1 scoop protein powder"], ["Mix and top with fruit"], 290, ["Post workout"], "5 mins"),
    snack1: createRecipe("Orange & Walnuts", ["1 orange", "5 walnut halves"], ["Enjoy"], 160, ["Antioxidants"], "3 mins"),
    lunch: createRecipe("Turkey Quinoa Bowl", ["100g turkey", "1/2 cup quinoa", "Greens"], ["Mix in bowl"], 410, ["Strength"], "15 mins"),
    snack2: createRecipe("Vanilla Protein Shake", ["1 scoop whey", "Water"], ["Mix"], 115, ["Quick pro"], "1 min"),
    dinner: createRecipe("Baked Chicken Breast", ["150g chicken", "Steamed asparagus"], ["Season and bake chicken"], 320, ["Cleanest pro"], "25 mins"),
    totalCalories: 1300
  },
  {
    day: 30,
    morningDrink: createRecipe("Honey Lemon Detox", ["1 cup warm water", "Lemon", "Honey"], ["Final detox boost"], 25, ["Completion"], "2 mins"),
    breakfast: createRecipe("Mixed Fruit Smoothie Bowl", ["1 cup mixed fruit", "1/2 cup yogurt", "Nuts"], ["Thick blend, top with nuts"], 320, ["Celebration"], "8 mins"),
    snack1: createRecipe("Apple & Almond Butter", ["1 apple", "1 tbsp almond butter"], ["Dip and eat"], 185, ["Good carbs"], "2 mins"),
    lunch: createRecipe("Healthy Chicken Pasta", ["100g chicken", "Whole wheat pasta", "Olive oil"], ["Light olive oil toss with chicken"], 460, ["Full fueling"], "20 mins"),
    snack2: createRecipe("Trail Mix Nuts", ["Small handful trail mix"], ["Snack"], 160, ["Minerals"], "1 min"),
    dinner: createRecipe("Vegetable Lentil Soup", ["1 big bowl lentil veg soup"], ["Last nourishing dinner"], 190, ["Maintenance"], "40 mins"),
    totalCalories: 1340
  }
];
