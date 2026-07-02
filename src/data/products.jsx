export const categoryMeta = {
  "სალათები": { label: { ka: "სალათები", en: "Salads" } },
  "პიცა": { label: { ka: "პიცა", en: "Pizza" } },
  "ხაჭაპური": { label: { ka: "ხაჭაპური", en: "Khachapuri" } },
  "სნექები და ფასტფუდი": { label: { ka: "სნექები და ფასტფუდი", en: "Snacks & Fast Food" } },
  "ბრუსკეტი": { label: { ka: "ბრუსკეტი", en: "Bruschetta" } },
  "დესერტი": { label: { ka: "დესერტი", en: "Dessert" } },
  "უალკოჰოლო სასმელები": { label: { ka: "უალკოჰოლო სასმელები", en: "Soft Drinks" } },
  "ყავა": { label: { ka: "ყავა", en: "Coffee" } },
  "ალკოჰოლური სასმელები": { label: { ka: "ალკოჰოლური სასმელები", en: "Alcohol" } },
}

export const menuItems = [
  // სალათები
  {
    product: { ka: "ცეზარი", en: "Caesar" },
    price: 26,
    category: "სალათები",
    description: { ka: "რომენის სალათი, კრუტონები, პარმეზანი, ცეზარის სოუსი", en: "Romaine lettuce, croutons, parmesan, caesar dressing" },
    image: "/images/caesar.jpg",
  },
  {
    product: { ka: "ბერძნული სალათი", en: "Greek Salad" },
    price: 22,
    category: "სალათები",
    description: { ka: "კიტრი, პომიდვრი, ფეტა, ზეთისხილი, წითელი ხახვი", en: "Cucumber, tomato, feta, olives, red onion" },
    image: "/images/greek-salad.jpg",
  },
  {
    product: { ka: "კიტრი-პომიდვრის სალათი", en: "Cucumber & Tomato Salad" },
    price: 16,
    category: "სალათები",
    description: { ka: "სეზონური ბოსტნეული, მწვანილი, ზეთისხილის ზეთი", en: "Seasonal vegetables, herbs, olive oil" },
    image: "/images/cucumber-tomato.jpg",
  },

  // პიცა
  {
    product: { ka: "4 ყველით (8 ნაჭ.)", en: "4 Cheese (8 pcs)" },
    price: 28,
    category: "პიცა",
    description: { ka: "მოცარელა, გოუდა, პარმეზანი, ბრინზა", en: "Mozzarella, gouda, parmesan, brinza" },
    image: "/images/4-cheese-8.jpg",
  },
  {
    product: { ka: "4 ყველით (6 ნაჭ.)", en: "4 Cheese (6 pcs)" },
    price: 24,
    category: "პიცა",
    description: { ka: "მოცარელა, გოუდა, პარმეზანი, ბრინზა", en: "Mozzarella, gouda, parmesan, brinza" },
    image: "/images/4-cheese-6.jpg",
  },
  {
    product: { ka: "პეპერონი (8 ნაჭ.)", en: "Pepperoni (8 pcs)" },
    price: 28,
    category: "პიცა",
    description: { ka: "მოცარელა, პეპერონი, პომიდვრის სოუსი", en: "Mozzarella, pepperoni, tomato sauce" },
    image: "/images/pepperoni-8.jpg",
  },
  {
    product: { ka: "პეპერონი (6 ნაჭ.)", en: "Pepperoni (6 pcs)" },
    price: 24,
    category: "პიცა",
    description: { ka: "მოცარელა, პეპერონი, პომიდვრის სოუსი", en: "Mozzarella, pepperoni, tomato sauce" },
    image: "/images/pepperoni-6.jpg",
  },
  {
    product: { ka: "მარგარიტა (8 ნაჭ.)", en: "Margherita (8 pcs)" },
    price: 26,
    category: "პიცა",
    description: { ka: "მოცარელა, პომიდვრის სოუსი, ბაზილიკი", en: "Mozzarella, tomato sauce, basil" },
    image: "/images/margherita-8.jpg",
  },
  {
    product: { ka: "მარგარიტა (6 ნაჭ.)", en: "Margherita (6 pcs)" },
    price: 22,
    category: "პიცა",
    description: { ka: "მოცარელა, პომიდვრის სოუსი, ბაზილიკი", en: "Mozzarella, tomato sauce, basil" },
    image: "/images/margherita-6.jpg",
  },

  // ხაჭაპური
  {
    product: { ka: "იმერული (8 ნაჭ.)", en: "Imeruli (8 pcs)" },
    price: 22,
    category: "ხაჭაპური",
    description: { ka: "ტრადიციული იმერული ხაჭო, ხელნაკეთი ცომი", en: "Traditional Imeretian cheese, homemade dough" },
    image: "/images/imeruli-8.jpg",
  },
  {
    product: { ka: "იმერული (6 ნაჭ.)", en: "Imeruli (6 pcs)" },
    price: 18,
    category: "ხაჭაპური",
    description: { ka: "ტრადიციული იმერული ხაჭო, ხელნაკეთი ცომი", en: "Traditional Imeretian cheese, homemade dough" },
    image: "/images/imeruli-6.jpg",
  },

  // სნექები და ფასტფუდი
  {
    product: { ka: "კარტოფილი ფრი კეჩუპით", en: "Fries with Ketchup" },
    price: 12,
    category: "სნექები და ფასტფუდი",
    description: { ka: "ოქროსფერი კარტოფილი ფრი, კეჩუპი", en: "Golden crispy fries, ketchup" },
    image: "/images/fries.jpg",
  },
  {
    product: { ka: "დიდი ჰოტდოგი ფრით და კეჩუპით", en: "Large Hotdog with Fries" },
    price: 22,
    category: "სნექები და ფასტფუდი",
    description: { ka: "დიდი სოსისი, პური, კეჩუპი, კარტოფილი ფრი", en: "Large sausage, bun, ketchup, fries" },
    image: "/images/hotdog-large.jpg",
  },
  {
    product: { ka: "ჰოტდოგის მენიუ (5 ჰოტდ., ფრი, კეჩ.)", en: "Hotdog Menu (5 pcs, Fries)" },
    price: 22,
    category: "სნექები და ფასტფუდი",
    description: { ka: "5 მინი ჰოტდოგი, კარტოფილი ფრი, კეჩუპი", en: "5 mini hotdogs, fries, ketchup" },
    image: "/images/hotdog-menu.jpg",
  },
  {
    product: { ka: "ქლაბსენდვიჩი ფრით და კეჩუპით", en: "Club Sandwich with Fries" },
    price: 26,
    category: "სნექები და ფასტფუდი",
    description: { ka: "სამშრიანი სენდვიჩი, ქათამი, ბეკონი, კარტოფილი ფრი", en: "Triple sandwich, chicken, bacon, fries" },
    image: "/images/club-sandwich.jpg",
  },

  // ბრუსკეტი
  {
    product: { ka: "კრემყველით და პეპერონით", en: "Cream Cheese & Pepperoni" },
    price: 20,
    category: "ბრუსკეტი",
    description: { ka: "5 ცალი — გახრამული პური, კრემყველი, პეპერონი", en: "5 pcs — toasted bread, cream cheese, pepperoni" },
    image: "/images/bruschetta-pepperoni.jpg",
  },
  {
    product: { ka: "კრემყველით და პროშუტოთი", en: "Cream Cheese & Prosciutto" },
    price: 20,
    category: "ბრუსკეტი",
    description: { ka: "5 ცალი — გახრამული პური, კრემყველი, პროშუტო", en: "5 pcs — toasted bread, cream cheese, prosciutto" },
    image: "/images/bruschetta-prosciutto.jpg",
  },
  {
    product: { ka: "კრემყველით, ჩერიპომიდვრით და ზეითისხილით", en: "Cream Cheese, Cherry Tomato & Olive" },
    price: 20,
    category: "ბრუსკეტი",
    description: { ka: "5 ცალი — გახრამული პური, კრემყველი, ჩერი, ზეთისხილი", en: "5 pcs — toasted bread, cream cheese, cherry tomato, olive" },
    image: "/images/bruschetta-cherry.jpg",
  },

  // დესერტი
  {
    product: { ka: "ნაყინი", en: "Ice Cream" },
    price: 8,
    category: "დესერტი",
    description: { ka: "სეზონური ნაყინი", en: "Seasonal ice cream" },
    image: "/images/ice-cream.jpg",
  },

  // უალკოჰოლო სასმელები
  {
    product: { ka: "წყალი (0.5 ლ)", en: "Water (0.5 L)" },
    price: 3,
    category: "უალკოჰოლო სასმელები",
    description: { ka: "მინერალური წყალი", en: "Mineral water" },
    image: "/images/water.jpg",
  },
  {
    product: { ka: "კოკა-კოლა", en: "Coca-Cola" },
    price: 5,
    category: "უალკოჰოლო სასმელები",
    description: { ka: "330 მლ", en: "330 ml" },
    image: "/images/coca-cola.jpg",
  },
  {
    product: { ka: "კოკა-კოლა ზერო", en: "Coca-Cola Zero" },
    price: 5,
    category: "უალკოჰოლო სასმელები",
    description: { ka: "330 მლ", en: "330 ml" },
    image: "/images/coca-cola-zero.jpg",
  },
  {
    product: { ka: "წვენი", en: "Juice" },
    price: 7,
    category: "უალკოჰოლო სასმელები",
    description: { ka: "სხვადასხვა გემო", en: "Various flavors" },
    image: "/images/juice.jpg",
  },

  // ყავა
  {
    product: { ka: "ამერიკანო", en: "Americano" },
    price: 6,
    category: "ყავა",
    description: { ka: "ახლად დაფქული ყავა, ცხელი წყალი", en: "Freshly ground coffee, hot water" },
    image: "/images/americano.jpg",
  },
  {
    product: { ka: "ამერიკანო ცივი", en: "Iced Americano" },
    price: 6,
    category: "ყავა",
    description: { ka: "ახლად დაფქული ყავა, ყინული", en: "Freshly ground coffee, ice" },
    image: "/images/iced-americano.jpg",
  },
  {
    product: { ka: "ცივი ყავა", en: "Cold Brew" },
    price: 12,
    category: "ყავა",
    description: { ka: "ნელა დახარშული ცივი ყავა", en: "Slow-brewed cold coffee" },
    image: "/images/cold-brew.jpg",
  },
  {
    product: { ka: "ცივი ყავა ნაყინით", en: "Cold Brew with Ice Cream" },
    price: 16,
    category: "ყავა",
    description: { ka: "ნელა დახარშული ცივი ყავა, ვანილის ნაყინი", en: "Slow-brewed cold coffee, vanilla ice cream" },
    image: "/images/cold-brew-icecream.jpg",
  },

  // ალკოჰოლური სასმელები
  {
    product: { ka: "აპეროლ შპრიცი", en: "Aperol Spritz" },
    price: 24,
    category: "ალკოჰოლური სასმელები",
    description: { ka: "აპეროლი, პროსეკო, სოდა, ფორთოხალი", en: "Aperol, prosecco, soda, orange" },
    image: "/images/aperol.jpg",
  },
  {
    product: { ka: "ჯინტონიკი", en: "Gin & Tonic" },
    price: 22,
    category: "ალკოჰოლური სასმელები",
    description: { ka: "პრემიუმ ჯინი, ტონიკი, ლიმონი", en: "Premium gin, tonic, lemon" },
    image: "/images/gin-tonic.jpg",
  },
  {
    product: { ka: "ლუდი კორონა", en: "Corona Beer" },
    price: 12,
    category: "ალკოჰოლური სასმელები",
    description: { ka: "330 მლ", en: "330 ml" },
    image: "/images/corona.jpg",
  },
  {
    product: { ka: "ლუდი ჰეინეკენი", en: "Heineken Beer" },
    price: 12,
    category: "ალკოჰოლური სასმელები",
    description: { ka: "330 მლ", en: "330 ml" },
    image: "/images/heineken.jpg",
  },
]