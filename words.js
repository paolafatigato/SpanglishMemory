// Ogni riga: [spagnolo, inglese, emoji]
// Per aggiungere parole basta aggiungere una riga (o un nuovo argomento).
const TOPICS = {
  "Animali": [
    ["Perro", "Dog", "🐶"],
    ["Gato", "Cat", "🐱"],
    ["Pez", "Fish", "🐟"],
    ["Pájaro", "Bird", "🐦"],
    ["Caballo", "Horse", "🐴"],
    ["Vaca", "Cow", "🐮"],
    ["Cerdo", "Pig", "🐷"],
    ["Conejo", "Rabbit", "🐰"],
    ["León", "Lion", "🦁"],
    ["Oso", "Bear", "🐻"],
    ["Rana", "Frog", "🐸"],
    ["Pato", "Duck", "🦆"],
    ["Ratón", "Mouse", "🐭"],
    ["Mono", "Monkey", "🐵"]
  ],
  "Colori": [
    ["Rojo", "Red", "🔴"],
    ["Azul", "Blue", "🔵"],
    ["Verde", "Green", "🟢"],
    ["Amarillo", "Yellow", "🟡"],
    ["Negro", "Black", "⚫"],
    ["Blanco", "White", "⚪"],
    ["Naranja", "Orange", "🟠"],
    ["Marrón", "Brown", "🟤"],
    ["Rosa", "Pink", "🌸"],
    ["Morado", "Purple", "🟣"]
  ],
  "Numeri": [
    ["Uno", "One", "1️⃣"],
    ["Dos", "Two", "2️⃣"],
    ["Tres", "Three", "3️⃣"],
    ["Cuatro", "Four", "4️⃣"],
    ["Cinco", "Five", "5️⃣"],
    ["Seis", "Six", "6️⃣"],
    ["Siete", "Seven", "7️⃣"],
    ["Ocho", "Eight", "8️⃣"],
    ["Nueve", "Nine", "9️⃣"],
    ["Diez", "Ten", "🔟"]
  ],
  "Cibo": [
    ["Manzana", "Apple", "🍎"],
    ["Plátano", "Banana", "🍌"],
    ["Fresa", "Strawberry", "🍓"],
    ["Uvas", "Grapes", "🍇"],
    ["Zanahoria", "Carrot", "🥕"],
    ["Leche", "Milk", "🥛"],
    ["Agua", "Water", "💧"],
    ["Pan", "Bread", "🍞"],
    ["Queso", "Cheese", "🧀"],
    ["Huevo", "Egg", "🥚"],
    ["Helado", "Ice cream", "🍨"],
    ["Pastel", "Cake", "🍰"]
  ],
  "Famiglia": [
    ["Madre", "Mother", "👩"],
    ["Padre", "Father", "👨"],
    ["Hermano", "Brother", "👦"],
    ["Hermana", "Sister", "👧"],
    ["Abuela", "Grandmother", "👵"],
    ["Abuelo", "Grandfather", "👴"],
    ["Bebé", "Baby", "👶"],
    ["Familia", "Family", "👪"]
  ],
  "Scuola": [
    ["Libro", "Book", "📖"],
    ["Lápiz", "Pencil", "✏️"],
    ["Bolígrafo", "Pen", "🖊️"],
    ["Tijeras", "Scissors", "✂️"],
    ["Mochila", "Backpack", "🎒"],
    ["Regla", "Ruler", "📏"],
    ["Cuaderno", "Notebook", "📓"],
    ["Silla", "Chair", "🪑"],
    ["Escuela", "School", "🏫"],
    ["Reloj", "Clock", "🕒"]
  ],
  "Natura": [
    ["Sol", "Sun", "☀️"],
    ["Luna", "Moon", "🌙"],
    ["Estrella", "Star", "⭐"],
    ["Árbol", "Tree", "🌳"],
    ["Flor", "Flower", "🌷"],
    ["Casa", "House", "🏠"],
    ["Lluvia", "Rain", "🌧️"],
    ["Nieve", "Snow", "❄️"],
    ["Fuego", "Fire", "🔥"],
    ["Mar", "Sea", "🌊"]
  ]
};
