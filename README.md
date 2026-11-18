# Swatchbook

Ett litet verktyg för färgtokens. Här samlar du färgerna i ditt designsystem, med namn, nyckel och en kort beskrivning av när de används.

Byggt med vanilla JavaScript, Express och SQLite.

## Det här kan du göra

- Lägga till, visa, redigera och ta bort tokens
- Sortera tokens i samlingar, till exempel Brand och Neutral
- Söka på namn eller nyckel medan du skriver
- Klicka på en rad för att se allt om en färg
- Växla mellan ljust och mörkt tema. Valet sparas till nästa gång

## Det här behöver du

**Node.js 22.5 eller senare.** Databasen använder `node:sqlite`, som är inbyggt i Node från den versionen.

Kolla din version:

```bash
node -v
```

## Kom igång

Installera det projektet behöver:

```bash
npm install
```

Starta appen:

```bash
npm start
```

Öppna sedan [http://localhost:8000](http://localhost:8000).

`npm start` bygger först CSS:en och startar sedan servern.

## Databasen

Databasen skapas av sig själv första gången servern startar. Den sparas i `db/swatchbook.db`.

- Tabellerna kommer från `db/schema.sql`
- Exempeldatan, nio tokens i två samlingar, kommer från `db/seed.sql`

**Vill du börja om?** Ta bort `db/swatchbook.db` och starta servern igen. Då skapas en ny databas med exempeldatan.

## Utveckla vidare

| Kommando        | Gör                                                        |
| --------------- | ---------------------------------------------------------- |
| `npm run dev`   | Startar servern och Tailwind. Båda laddar om när du sparar |
| `npm run build` | Bygger bara CSS:en                                         |
| `npm start`     | Bygger CSS:en och startar servern                          |

Porten är 8000. Behöver du en annan:

```bash
PORT=3000 npm start
```

## API

| Metod    | Adress             | Gör                   |
| -------- | ------------------ | --------------------- |
| `GET`    | `/api/tokens`      | Hämtar alla tokens    |
| `POST`   | `/api/tokens`      | Skapar en token       |
| `PUT`    | `/api/tokens/:id`  | Uppdaterar en token   |
| `DELETE` | `/api/tokens/:id`  | Tar bort en token     |
| `GET`    | `/api/collections` | Hämtar alla samlingar |

Felaktig data ger `400` med ett meddelande. En token som inte finns ger `404`.
