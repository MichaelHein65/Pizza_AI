const getScript = (type = 'default') => {
    const isVegi = type === 'vegi';

    return {
        initial: {
            id: 'initial',
            next: 'ingredients',
            text: {
                de: "Hallo! Ich bin dein KI-Pizza-Assistent. Lass uns deine Traum-Pizza backen! Welche Richtung soll es gehen? Klassisch oder Vegetarisch?",
                en: "Hello! I am your AI Pizza Assistant. Let's bake your dream pizza! Which way should we go? Classic or Veggie?"
            },
            imagePrompt: "A clean, modern kitchen counter with a wooden surface, soft lighting, ready for baking",
            imageAlt: "Clean Kitchen Workspace"
        },
        ingredients: {
            id: 'ingredients',
            imageId: isVegi ? 'ingredients_vegi' : 'ingredients',
            next: 'kneading',
            text: {
                de: isVegi
                    ? "Für deine Vegi-Pizza brauchen wir: Mehl, Wasser, Hefe, Salz, Olivenöl – und natürlich frisches Gemüse wie Paprika, Zucchini und Mais direkt parat halten!"
                    : "Lass uns eine Pizza backen. Zutaten: Mehl, Wasser, Hefe, Salz und etwas Olivenöl. Hast du alles?",
                en: isVegi
                    ? "For your veggie pizza we need: flour, water, yeast, salt, olive oil – and keep fresh veggies like peppers, zucchini and corn ready!"
                    : "Let's bake a pizza. Ingredients: flour, water, yeast, salt, and some olive oil. Do you have everything?"
            },
            imagePrompt: isVegi
                ? "Ingredients for pizza dough plus fresh vegetables (peppers, corn, zucchini) on a wooden table. Photorealistic."
                : "Ingredients for pizza dough arranged on a wooden table: pile of white flour, glass of water, fresh yeast cube, sea salt, olive oil bottle. Photorealistic, warm lighting.",
            imageAlt: isVegi ? "Vegi Pizza Ingredients" : "Pizza Ingredients"
        },
        kneading: {
            id: 'kneading',
            next: 'rising',
            text: {
                de: "Jetzt wird es handfest! Vermische die Zutaten und knete den Teig kräftig für mindestens 10 Minuten, bis er glatt ist.",
                en: "Now it gets hands-on! Mix the ingredients and knead the dough vigorously for at least 10 minutes until it is smooth."
            },
            imagePrompt: "Close up of hands kneading pizza dough on a floured wooden surface. Action shot, flour dust in air, dynamic lighting.",
            imageAlt: "Kneading Dough"
        },
        rising: {
            id: 'rising',
            next: 'topping',
            text: {
                de: "Geduld ist wichtig. Lass den Teig nun an einem warmen Ort ruhen, bis er sich verdoppelt hat (ca. 1 Stunde).",
                en: "Patience is key. Let the dough rest in a warm place until it has doubled in size (approx. 1 hour)."
            },
            imagePrompt: "A big ball of pizza dough rising in a glass bowl covered with a cloth, sitting in a sunlit corner of the kitchen.",
            imageAlt: "Dough Rising"
        },
        topping: {
            id: 'topping',
            imageId: isVegi ? 'topping_vegi' : 'topping',
            next: 'baking',
            text: {
                de: isVegi
                    ? "Teig bereit! Rolle ihn aus. Verteile die Tomatensoße und dann das bunte Gemüse: Paprika, Mais, Zucchini. Zum Schluss Mozzarella!"
                    : "Der Teig ist bereit! Rolle ihn aus. Klassisch belegen: Tomatensoße, Mozzarella, vielleicht etwas Salami und Basilikum?",
                en: isVegi
                    ? "Dough ready! Roll it out. Spread tomato sauce and then the colorful veggies: peppers, corn, zucchini. Finish with mozzarella!"
                    : "The dough is ready! Roll it out. Classic toppings: tomato sauce, mozzarella, maybe some salami and basil?"
            },
            imagePrompt: isVegi
                ? "Raw pizza dough topped with tomato sauce, corn, peppers, zucchini slices and mozzarella. Colorful and fresh."
                : "A raw pizza dough rolled out on a peel, being topped with tomato sauce and fresh mozzarella. Vibrant colors.",
            imageAlt: isVegi ? "Topping Vegi Pizza" : "Topping the Pizza"
        },
        baking: {
            id: 'baking',
            next: 'finished',
            text: {
                de: "Ab in den Ofen! Backe die Pizza bei maximaler Hitze (250°C+) für ca. 8-10 Minuten.",
                en: "Into the oven! Bake the pizza at maximum heat (250°C+) for about 8-10 minutes."
            },
            imagePrompt: "Pizza baking in a wood-fired oven or hot domestic oven, cheese bubbly and browning, crust rising.",
            imageAlt: "Pizza Baking"
        },
        finished: {
            id: 'finished',
            imageId: isVegi ? 'finished_vegi' : 'finished',
            next: null,
            text: {
                de: isVegi
                    ? "Deine vegetarische Pizza sieht köstlich aus! Knackiges Gemüse und geschmolzener Käse. Guten Appetit!"
                    : "Fantastisch! Deine Pizza ist fertig. Goldbraun und duftend. Guten Appetit!",
                en: isVegi
                    ? "Your veggie pizza looks delicious! Crunchy vegetables and melted cheese. Enjoy!"
                    : "Fantastic! Your pizza is ready. Golden brown and fragrant. Enjoy!"
            },
            imagePrompt: isVegi
                ? "Freshly baked vegetarian pizza with corn, peppers, zucchini, melted cheese, on wooden board. Steam rising."
                : "A freshly baked, delicious margherita or pepperoni pizza on a wooden board, steam rising, basil leaves on top.",
            imageAlt: "Finished Pizza"
        }
    };
};

export const SCRIPT = getScript('default'); // Backward compatibility if needed temporarily
export { getScript };
export const STEPS_ORDER = ['initial', 'ingredients', 'kneading', 'rising', 'topping', 'baking', 'finished'];
