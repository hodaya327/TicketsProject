# מערכת קריאות שירות

שרת ב-ASP.NET Core ולקוח ב-React.

## דרישות

- .NET 10 SDK
- Node.js

## הרצה

שרת:

```bash
cd TicketsApi
dotnet run --launch-profile http
```

השרת עולה על http://localhost:5169

לקוח (בטרמינל נפרד):

```bash
cd tickets-client
npm install
npm run dev
```

האתר נפתח בכתובת http://localhost:5173

השרת והלקוח צריכים לרוץ במקביל.
