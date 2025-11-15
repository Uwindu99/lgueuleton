import { useState } from "react";
import Hero from "@/components/Hero";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const Menus = () => {
  const [activeTab, setActiveTab] = useState("breakfast");

  const menuTimes: Record<string, string> = {
    breakfast: "Breakfast · 8:00 AM – 12:00 PM",
    brunch: "Brunch · 12:00 PM – 4:00 PM",
    lunch: "Lunch · 12:00 PM – 4:00 PM",
    dinner: "Dinner · 5:00 PM – 9:00 PM",
  };

  const menuData = {
    breakfast: {
      sections: [
        {
          title: "",
          items: [
            {
              name: "L’Gueuleton Breakfast Basket",
              details: [
                "Le Petit Déjeuner Classique",
                "House-made croissant or pain au chocolat",
                "Slices of baguette, cultured butter, fig or strawberry jam",
                "Camembert wedges, fresh grapes (1WHT, 3, 7)",
              ],
              price: "€12.50",
            },
            {
              name: "Avocado & Eggs (V)",
              details: ["Grilled Croissant, Guacamole, Poached Eggs, Rocket", "Parmesan, Brunch Potatoes (1WHT, 3, 7, 10, 12)"],
              price: "€16.50",
            },
            {
              name: "Greek Yogurt",
              details: ["Granola, Honey, Red Fruit Compote, Blueberries, Chocolate (7, 8HZL)"],
              price: "€5",
            },
              {
              name: "Croque Monsieur",
              details: ["Country Sourdough, Béchamel, Ham, Comte Cheese, Salad, Fries. Add 2 fried eggs €2.00 (1WHT, 7, 10, 12)"],
              price: "€16.50",
            },
            {
              name: "The Petit Déjeuner Franco-Irlandais",
              details: ["Full Irish Breakfast – with a French Twist.","Breakfast sausage, Fried egg, Smoked bacon, Kelly’s black & white pudding, Flat cap mushrooms, Slow-roasted tomatoes, Toasted sourdough. (1WHT, 3, 7, 12)"],
              price: "€17.50",
            },
            {
              name: "French Toast (V)",
              details: ["House Made Brioche, Red Fruit, Maple Syrup, Chantilly (1WHT, 3, 7). Add Bacon €2.00"],
              price: "€16.00",
            },
            {
              name: "Eggs Benedict",
              details: ["House Made Muffins, Poached Eggs, Bacon, Mix Leaves, Hollandaise Sauce (1WHT, 3, 7, 12) GF AVAILABLE"],
              price: "€16.50",
            },
          ],
        },
      ],
    },
    brunch: {
      sections: [
        {
          title: "STARTERS",
          items: [
            {
              name: "L’gueuleton Classic Onion Soup(V)",
              details: [
                "Seeded sourdough with smashed avocado",
                "Soft-poached eggs, feta crumble, chili oil",
              ],
              price: "€11.50",
            },
            {
              name: "Sautéed Gambas & ‘Nduja",
              details: [
                "White Wine, Garlic & Coriander Butter, Baguette (1WHT,2,3,7,10,12)",
              ],
              price: "€15.50",
            },
            {
              name: "Roasted Tomato & Black Olive Tart",
              details: [
                "House-cured salmon over dill cream cheese",
                "Pickled red onions, capers, lemon zest",
              ],
              price: "€13",
            },
          ],
        },
        {
          title: "MAINS",
          items: [
            {
              name: "Pannéd Chicken",
              details: ["Pan Fried Chicken Breast in Capers & Parsley, Fried Egg,Baby Gem, Caesar Dressing, Parmesan (1WHT,3,7,10,12)"],
              price: "€18",
            },
            {
              name: "Shakshouka(V)",
              details: ["Eggs Baked in North African Tomatoes,Red Pepper,Chilli,Garlic,Coriander,Sourdough Bread (1WHT,3,7,9,12)"],
              price: "€20",
            },
            {
              name: "Cheese Burger",
              details: ["Chargrilled Beef Burger,Caramelised Onions,Dill Pickle,Cheese,Toasted Bun, Fries (1WHT,3,7,10,12)"],
              price: "€20",
            },
            {
              name: "Eggs Benedict",
              details: ["House Made Muffins, Poached Eggs, Bacon, Mix Leaves, Hollandaise Sauce. Change Bacon for Salmon €3.(1WHT,3,7,12) GF AVAILABLE"],
              price: "€16.50",
            },
             {
              name: "Omelette Arnold Bennett",
              details: ["Smoked Haddock Mornay sauce, Comte Cheese,Chives,Salad,Baguette (1WHT,3,7) GF AVAILABLE"],
              price: "€17",
            },
          ],
        },
      ],
    },
    lunch: {
      sections: [
        {
          title: "STARTERS",
          items: [
            {
              name: "L’gueuleton Classic Onion Soup(V)",
              details: [
                "Red Port Wine Reduction, Comte Cheese, Baguette, Guinness Bread (1WTH,7,9,10,12) GF Available",
              ],
              price: "€11.50",
            },
            {
              name: "Sautéed Gambas & ‘Nduja ",
              details: [
                "White Wine, Garlic & Coriander Butter, Baguette (1WHT,2,3,7,10,12)",
              ],
              price: "€15.50",
            },
            {
              name: "Roasted Tomato & Black Olive Tart",
              details: [
                "Whipped Goats Cheese, Soft Herb Salad (1WHT,7,10,12)",
              ],
              price: "€13",
            },
            {
              name: "Chicken Liver Parfait",
              details: [
                "Muscat Grape Chutney,Toasted Brioche(1WHT,3,7,9,10,12)",
              ],
              price: "€13",
            },
          ],
        },
        {
          title: "Mains",
          items: [
            {
              name: "Croque Monsieur",
              details: [
                "Country Sourdough, Bechamel, Ham, Comte Cheese, Salad, Fries. Add 2 fried eggs €2.00 (1WHT,7,10,12)",
              ],
              price: "€16.50",
            },
            {
              name: "Moules Frites",
              details: [
                "Killary Fjord Connemara Mussels,Onion,Garlic,Cream,Parsley, Fries, Baguette (1WHT,9,12,14)GF Available",
              ],
              price: "€18",
            },
            {
              name: "Cheese Burger",
              details: [
                "Chargrilled Beef Burger,Caramelised Onions,Dill Pickle,Cheese,Toasted Bun, Fries (1WHT,3,7,10,12)",
              ],
              price: "€20",
            },
            {
              name: "Pan Fried Organic Salmon",
              details: [
                "Braised Fennel, Sauce Bois Boudran, Crispy Capers (4,6,10,12)",
              ],
              price: "€25",
            },
          ],
        },
      ],
    },
    dinner: {
      sections: [
        {
          title: "STARTERS",
          items: [
            {
              name: "Crispy Lamb Sweetbreads",
              details: ["Diable Sauce, Caper Cream, Parsley, Fried Capers (1WHT,7,12)"],
              price: "€14",
            },
             {
              name: "Sautéed Gambas & ‘Nduja ",
              details: [
                "White Wine, Garlic & Coriander Butter, Baguette (1WHT,2,3,7,10,12)",
              ],
              price: "€15.50",
            },
            {
              name: "Roasted Tomato & Black Olive Tart",
              details: [
                "Whipped Goats Cheese, Soft Herb Salad (1WHT,7,10,12)",
              ],
              price: "€13",
            },
            {
              name: "Chicken Liver Parfait",
              details: [
                "Muscat Grape Chutney,Toasted Brioche(1WHT,3,7,9,10,12)",
              ],
              price: "€13",
            },
          ],
        },
        {
          title: "MAINS",
          items: [
            {
              name: "Croque Monsieur",
              details: [
                "Country Sourdough, Bechamel, Ham, Comte Cheese, Salad, Fries. Add 2 fried eggs €2.00 (1WHT,7,10,12)",
              ],
              price: "€16.50",
            },
            {
              name: "Moules Frites",
              details: [
                "Killary Fjord Connemara Mussels,Onion,Garlic,Cream,Parsley, Fries, Baguette (1WHT,9,12,14)GF Available",
              ],
              price: "€18",
            },
            {
              name: "Cheese Burger",
              details: [
                "Chargrilled Beef Burger,Caramelised Onions,Dill Pickle,Cheese,Toasted Bun, Fries (1WHT,3,7,10,12)",
              ],
              price: "€20",
            },
            {
              name: "Pan Fried Organic Salmon",
              details: [
                "Braised Fennel, Sauce Bois Boudran, Crispy Capers (4,6,10,12)",
              ],
              price: "€25",
            },
          ],
        },
        
      ],
    },
  };

  const renderMenu = (menu: typeof menuData.breakfast) => (
    <div className="max-w-4xl mx-auto space-y-12 animate-fade-up">
      {menu.sections.map((section) => (
        <div key={section.title}>
          <h3 className="font-serif text-3xl font-bold text-primary mb-6 pb-3 border-b-2 border-accent">
            {section.title}
          </h3>
          <div className="space-y-6">
            {section.items.map((item) => (
              <div
                key={item.name}
                className="flex justify-between items-start gap-4 group hover:bg-muted/30 p-4 rounded-lg transition-smooth"
              >
                <div className="flex-1">
                  <h4 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-smooth">
                    {item.name}
                  </h4>
                  <ul className="text-muted-foreground text-sm leading-relaxed list-disc pl-5 space-y-1">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
                <span className="font-sans text-lg font-semibold text-primary flex-shrink-0">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen">
      <Hero
        title="Our Menus"
        subtitle="Discover the flavors of France"
        backgroundImage="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070"
        height="medium"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-16 h-auto p-1 bg-muted">
              <TabsTrigger
                value="breakfast"
                className="font-sans text-sm md:text-base font-medium uppercase tracking-wide py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md transition-smooth"
              >
                Breakfast
              </TabsTrigger>
              <TabsTrigger
                value="brunch"
                className="font-sans text-sm md:text-base font-medium uppercase tracking-wide py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md transition-smooth"
              >
                Brunch
              </TabsTrigger>
              <TabsTrigger
                value="lunch"
                className="font-sans text-sm md:text-base font-medium uppercase tracking-wide py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md transition-smooth"
              >
                Lunch
              </TabsTrigger>
              <TabsTrigger
                value="dinner"
                className="font-sans text-sm md:text-base font-medium uppercase tracking-wide py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md transition-smooth"
              >
                Dinner
              </TabsTrigger>
            </TabsList>

            <TabsContent value="breakfast">
              <div className="text-center mb-12 space-y-2 animate-fade-up">
                <p className="uppercase tracking-[0.4em] text-xs text-muted-foreground">Serving Time</p>
                <h2 className="font-serif text-3xl font-bold text-primary">{menuTimes.breakfast}</h2>
              </div>
              {renderMenu(menuData.breakfast)}
            </TabsContent>
            <TabsContent value="brunch">
              <div className="text-center mb-12 space-y-2 animate-fade-up">
                <p className="uppercase tracking-[0.4em] text-xs text-muted-foreground">Serving Time</p>
                <h2 className="font-serif text-3xl font-bold text-primary">{menuTimes.brunch}</h2>
              </div>
              {renderMenu(menuData.brunch)}
            </TabsContent>
            <TabsContent value="lunch">
              <div className="text-center mb-12 space-y-2 animate-fade-up">
                <p className="uppercase tracking-[0.4em] text-xs text-muted-foreground">Serving Time</p>
                <h2 className="font-serif text-3xl font-bold text-primary">{menuTimes.lunch}</h2>
              </div>
              {renderMenu(menuData.lunch)}
            </TabsContent>
            <TabsContent value="dinner">
              <div className="text-center mb-12 space-y-2 animate-fade-up">
                <p className="uppercase tracking-[0.4em] text-xs text-muted-foreground">Serving Time</p>
                <h2 className="font-serif text-3xl font-bold text-primary">{menuTimes.dinner}</h2>
              </div>
              {renderMenu(menuData.dinner)}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Menus;
