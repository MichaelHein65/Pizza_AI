import React from 'react';

const RECIPES = {
    default: {
        title: { de: "Klassische Pizza Margherita", en: "Classic Pizza Margherita" },
        ingredients: {
            de: [
                "500g Weizenmehl (Typ 00)",
                "325ml lauwarmes Wasser",
                "7g Trockenhefe (oder 1/2 Würfel frisch)",
                "1 TL Zucker",
                "2 TL Salz",
                "2 EL Olivenöl",
                "400g Dosentomaten (San Marzano)",
                "250g Mozzarella",
                "Frischer Basilikum"
            ],
            en: [
                "500g Wheat Flour (Type 00)",
                "325ml Lukewarm Water",
                "7g Dry Yeast",
                "1 tsp Sugar",
                "2 tsp Salt",
                "2 tbsp Olive Oil",
                "400g Canned Tomatoes",
                "250g Mozzarella",
                "Fresh Basil"
            ]
        },
        steps: {
            de: [
                "Mehl in eine Schüssel geben und eine Mulde formen. Wasser, Hefe und Zucker verrühren und hineingießen.",
                "Öl und Salz zum Rand geben. Alles zu einem glatten Teig verkneten (mind. 10 Min).",
                "Teig abgedeckt an einem warmen Ort 1 Stunde gehen lassen, bis er sich verdoppelt hat.",
                "Ofen auf maximale Hitze vorheizen (250°C - 300°C).",
                "Teig teilen und dünn ausrollen.",
                "Mit zerdrückten Tomaten bestreichen und mit Mozzarella belegen.",
                "Ca. 8-10 Minuten goldbraun backen. Vor dem Servieren mit Basilikum garnieren."
            ],
            en: [
                "Place flour in a bowl/well. Mix water, yeast, and sugar and pour in.",
                "Add oil and salt. Knead vigorously for at least 10 minutes until smooth.",
                "Cover and let rest in a warm place for 1 hour until doubled in size.",
                "Preheat oven to max heat (250°C - 300°C).",
                "Divide dough and roll out thinly.",
                "Top with crushed tomatoes and mozzarella.",
                "Bake for 8-10 minutes until golden. Garnish with basil before serving."
            ]
        }
    },
    vegi: {
        title: { de: "Knackige Vegi-Pizza", en: "Crunchy Veggie Pizza" },
        ingredients: {
            de: [
                "500g Weizenmehl",
                "325ml Wasser",
                "7g Hefe",
                "Salz & Olivenöl",
                "200ml Tomatensoße",
                "1 Rote Paprika (in Streifen)",
                "1 Zucchini (in Scheiben)",
                "1 Dose Mais",
                "200g Mozzarella"
            ],
            en: [
                "500g Flour",
                "325ml Water",
                "7g Yeast",
                "Salt & Olive Oil",
                "200ml Tomato Sauce",
                "1 Red Pepper (strips)",
                "1 Zucchini (slices)",
                "1 can Corn",
                "200g Mozzarella"
            ]
        },
        steps: {
            de: [
                "Teig wie im Grundrezept zubereiten und gehen lassen.",
                "Gemüse waschen und schneiden. Ofen vorheizen.",
                "Teig ausrollen und mit Soße bestreichen.",
                "Großzügig mit Paprika, Zucchini und Mais belegen.",
                "Mozzarella darüber geben.",
                "Bei 250°C für 10-12 Minuten backen, bis das Gemüse leicht geröstet ist."
            ],
            en: [
                "Prepare dough as per basic recipe and let rise.",
                "Wash and cut vegetables. Preheat oven.",
                "Roll out dough and spread sauce.",
                "Top generously with peppers, zucchini, and corn.",
                "Add mozzarella.",
                "Bake at 250°C for 10-12 minutes until veggies are roasted."
            ]
        }
    }
};

export default function PrintRecipe({ pizzaType, language }) {
    const recipe = RECIPES[pizzaType] || RECIPES.default;
    const t = (key) => key[language] || key['de'];

    return (
        <div className="print-recipe">
            <header className="recipe-header">
                <h1>🍕 {t(recipe.title)}</h1>
                <p className="subtitle">Pizza Coach AI Recommends</p>
            </header>

            <section className="recipe-section">
                <h2>{language === 'en' ? 'Ingredients' : 'Zutaten'}</h2>
                <ul className="ingredients-list">
                    {t(recipe.ingredients).map((ing, i) => (
                        <li key={i}>{ing}</li>
                    ))}
                </ul>
            </section>

            <section className="recipe-section">
                <h2>{language === 'en' ? 'Instructions' : 'Zubereitung'}</h2>
                <ol className="steps-list">
                    {t(recipe.steps).map((step, i) => (
                        <li key={i}>{step}</li>
                    ))}
                </ol>
            </section>

            <footer className="recipe-footer">
                <p>Guten Appetit! / Enjoy!</p>
            </footer>
        </div>
    );
}
