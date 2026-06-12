/* Food knowledge base — nutrition per typical serving (approx).
   `color` (RGB) is used by the offline analyzer to guess from a photo.
   `balanced` = how complete a breakfast it is on its own (0-100). */

export const FOOD_DB = [
  { id:"poha", name:"Poha", emojiKey:"poha", color:[233,209,128], calories:270, protein:6, carbs:45, fat:6, fiber:4, balanced:72,
    openers:["Oh wow, that poha looks delicious — flattened rice done right!","Poha! A true breakfast-club classic. Light, golden and glorious.","Now THIS is a plate. Poha with a squeeze of lime? Chef's kiss."],
    note:"Poha is gentle on the stomach and quick to digest. Toss in peanuts and a boiled egg on the side to push the protein up." },
  { id:"paratha", name:"Paratha", emojiKey:"paratha", color:[206,160,96], calories:330, protein:8, carbs:42, fat:14, fiber:5, balanced:78,
    openers:["Oh wow, a hot paratha straight off the tawa — respect.","Paratha detected! Buttery, layered and built for a long morning.","That paratha looks seriously good. Discipline tastes great today."],
    note:"A stuffed paratha (aloo/paneer) brings carbs AND protein. Pair with curd to round it into a complete meal." },
  { id:"eggs", name:"Eggs", emojiKey:"eggs", color:[243,222,150], calories:220, protein:18, carbs:2, fat:15, fiber:0, balanced:70,
    openers:["Oh wow — eggs! The protein MVP of any breakfast table.","Sunny side up and ready to win the day. Lovely plate.","Eggs spotted! Your muscles are sending a thank-you note."],
    note:"Eggs are a protein powerhouse but low on carbs. Add toast or a paratha for steady morning energy." },
  { id:"sandwich", name:"Sandwich", emojiKey:"sandwich", color:[196,178,120], calories:290, protein:11, carbs:38, fat:10, fiber:5, balanced:80,
    openers:["Oh wow, a stacked sandwich — neat, balanced and handsome.","Sandwich incoming! Bread, veggies, protein — the holy trinity.","That's a tidy sandwich. Efficient breakfast energy, I like it."],
    note:"A veggie + paneer/egg sandwich is one of the most balanced grab-and-go breakfasts you can build." },
  { id:"idli", name:"Idli", emojiKey:"idli", color:[240,238,228], calories:210, protein:7, carbs:40, fat:2, fiber:3, balanced:74,
    openers:["Oh wow, fluffy idlis — steamed to soft, pillowy perfection.","Idli! Low-fat, fermented and beautifully gentle. Great pick.","Those idlis look like little clouds. Sambar's lucky to meet them."],
    note:"Idli is steamed (almost no oil) and fermented, so it's easy to digest. Sambar adds protein and veggies — keep it close." },
  { id:"dosa", name:"Dosa", emojiKey:"dosa", color:[214,176,112], calories:260, protein:6, carbs:44, fat:9, fiber:3, balanced:73,
    openers:["Oh wow, a crispy golden dosa — that crackle is audible from here.","Dosa! Thin, crisp and quietly magnificent. Excellent submission.","A dosa this crisp deserves bonus points (sadly I only do the math)."],
    note:"A masala dosa carries carbs from the crepe and potato. Pair with sambar or coconut chutney for protein and good fats." },
  { id:"upma", name:"Upma", emojiKey:"upma", color:[224,214,176], calories:250, protein:7, carbs:40, fat:8, fiber:4, balanced:71,
    openers:["Oh wow, a warm bowl of upma — comfort in semolina form.","Upma! Savoury, soft and full of veggies. Solid morning fuel.","That upma looks cosy. Exactly what a focused morning needs."],
    note:"Upma made with veggies and a few nuts is a balanced, fibre-friendly start. Go easy on the oil and you're golden." },
  { id:"pancakes", name:"Pancakes", emojiKey:"pancakes", color:[222,180,120], calories:350, protein:8, carbs:52, fat:12, fiber:2, balanced:64,
    openers:["Oh wow, a stack of pancakes — breakfast as a celebration.","Pancakes! Fluffy, golden and a little bit indulgent. We allow it.","Those pancakes look dreamy. Drizzle responsibly, champion."],
    note:"Pancakes lean sweet and carb-heavy. Top with fruit and a spoon of curd/peanut butter to balance the sugar spike." },
  { id:"toast", name:"Toast", emojiKey:"toast", color:[210,168,104], calories:200, protein:6, carbs:30, fat:6, fiber:4, balanced:60,
    openers:["Oh wow, golden buttered toast — simple, honest, dependable.","Toast! Crisp edges, soft middle. A reliable breakfast handshake.","That toast has a lovely tan. Add some protein and it's unstoppable."],
    note:"Toast alone is mostly carbs. Add eggs, peanut butter or avocado to turn it into a genuinely balanced plate." },
  { id:"fruitbowl", name:"Fruit Bowl", emojiKey:"fruitbowl", color:[232,120,120], calories:180, protein:3, carbs:38, fat:2, fiber:7, balanced:68,
    openers:["Oh wow, a rainbow fruit bowl — vitamins on a plate!","Fruit bowl! Fresh, bright and bursting with fibre. Beautiful.","That bowl is glowing with colour. Your gut is cheering right now."],
    note:"Fruit brings fibre and vitamins but little protein. Add yoghurt or nuts to keep you full until lunch." }
];

export const DEFAULT_BALANCED_TARGET = { protein: 20, carbs: 50, fat: 17, fiber: 7 };
