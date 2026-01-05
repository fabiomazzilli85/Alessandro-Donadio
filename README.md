# Alessandro Donadio - Sito Web Professionale

Sito web professionale per Alessandro Donadio, Psicoterapeuta ad orientamento Cognitivo-Comportamentale.

## 📋 Indice

- [Panoramica](#panoramica)
- [Caratteristiche](#caratteristiche)
- [Struttura del Progetto](#struttura-del-progetto)
- [Tecnologie Utilizzate](#tecnologie-utilizzate)
- [Installazione](#installazione)
- [Personalizzazione](#personalizzazione)
- [SEO e Accessibilità](#seo-e-accessibilità)
- [Browser Supportati](#browser-supportati)
- [Note Tecniche](#note-tecniche)

## 🎯 Panoramica

Sito web responsivo e professionale realizzato per uno psicoterapeuta cognitivo-comportamentale. Il design è minimalista ed elegante, con una palette di colori pastello sobria che trasmette professionalità e serenità.

### Obiettivi del Sito

- Presentare il professionista e le sue competenze
- Illustrare le aree di intervento terapeutico
- Facilitare la prenotazione di consulenze
- Fornire informazioni chiare sui percorsi terapeutici
- Creare fiducia attraverso testimonianze

## ✨ Caratteristiche

### Design e UX

- **Design minimalista ed elegante** con tipografia curata
- **Palette colori pastello** (toni verdi, beige e neutri)
- **Completamente responsivo** su tutti i dispositivi (desktop, tablet, mobile)
- **Animazioni soft** per scroll e interazioni
- **Navigazione intuitiva** con menu fisso

### Sezioni Principali

1. **Header** - Logo/testata, menu di navigazione, pulsante CTA
2. **Hero Section** - Nome, titolo professionale, claim, foto professionale
3. **Chi sono** - Biografia, formazione, iscrizione all'Ordine, esperienza
4. **Aree di intervento** - 23 aree terapeutiche con icone e descrizioni
5. **Percorsi e modalità** - Colloquio iniziale, terapia individuale, terapia di coppia
6. **Testimonianze** - Recensioni di pazienti (anonime)
7. **Contatti** - Form di contatto completo con validazione
8. **Footer** - Informazioni legali, link utili, contatti

### Funzionalità JavaScript

- ✅ **Validazione form lato client** - Controllo real-time dei campi
- ✅ **Mobile menu toggle** - Menu hamburger responsive
- ✅ **Scroll animations** - Animazioni smooth allo scroll
- ✅ **Success modal** - Modale di conferma invio form
- ✅ **Scroll to top button** - Bottone per tornare su
- ✅ **Active navigation highlight** - Evidenziazione sezione corrente
- ✅ **Smooth scrolling** - Scroll fluido tra le sezioni
- ✅ **Focus trap in modal** - Accessibilità per tastiera
- ✅ **Lazy loading ready** - Supporto per caricamento immagini lazy

## 📁 Struttura del Progetto

```
alessandro-donadio-psicoterapeuta/
│
├── index.html                 # Pagina principale
├── README.md                  # Documentazione del progetto
├── TEMPLATE_CONTATTO.md       # Template per contatti
│
├── css/                       # Cartella per CSS personalizzati (opzionale)
│
├── js/
│   └── main.js               # JavaScript principale
│
└── images/                    # Cartella per immagini
    └── (foto professionali, icone personalizzate, ecc.)
```

## 🛠 Tecnologie Utilizzate

### Frontend

- **HTML5** - Markup semantico
- **Tailwind CSS** (CDN) - Framework CSS utility-first
- **JavaScript (ES6+)** - Interattività e validazione
- **Font Awesome 6.4** - Icone vettoriali
- **Google Fonts** - Inter (body) e Playfair Display (heading)

### Caratteristiche Tecniche

- **CDN-based** - Nessuna build necessaria
- **Vanilla JavaScript** - Nessuna dipendenza da framework
- **Mobile-first** - Design responsivo da mobile a desktop
- **Accessibilità WCAG 2.1** - Semantica HTML, ARIA labels
- **SEO-friendly** - Meta tag, heading gerarchici, alt text

## 🚀 Installazione

### Opzione 1: Apertura Diretta (Consigliata per Test)

1. Scarica tutti i file del progetto
2. Apri `index.html` direttamente nel browser
3. Il sito funzionerà immediatamente (usa CDN per CSS/JS)

### Opzione 2: Server Locale

```bash
# Usando Python 3
cd alessandro-donadio-psicoterapeuta
python -m http.server 8000

# Oppure usando Node.js
npx http-server -p 8000
```

Apri il browser su `http://localhost:8000`

### Opzione 3: Hosting Web

1. Carica tutti i file su hosting web (es. Netlify, Vercel, GitHub Pages)
2. Assicurati che `index.html` sia nella root
3. Il sito sarà online e funzionante

## 🎨 Personalizzazione

### Modifica Colori

I colori sono definiti nella configurazione Tailwind nel file `index.html`:

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#7C9885',      // Verde salvia
                secondary: '#B5C9A9',    // Verde chiaro
                accent: '#E8DCC8',       // Beige
                neutral: '#F5F5F0',      // Bianco sporco
                dark: '#2C3E3F'          // Grigio scuro
            }
        }
    }
}
```

### Modifica Contenuti

**Informazioni professionista:**
- Cerca e sostituisci "Alessandro Donadio" con il nome desiderato
- Modifica biografia nella sezione `#chi-sono`
- Aggiorna numero iscrizione Ordine Psicologi

**Recapiti:**
- Email: cerca `info@alessandrodonadio.it` e sostituisci
- Telefono: cerca `+39 333 123 4567` e sostituisci
- Indirizzo: modifica "Via Roma 123, 10100 Torino"

**Aree di intervento:**
- Le 23 aree sono nella sezione `#aree-intervento`
- Puoi aggiungere, rimuovere o modificare le card

**Testimonianze:**
- Modifica le recensioni nella sezione `#testimonianze`
- Aggiungi o rimuovi card secondo necessità

### Aggiungere Foto Professionista

Sostituisci il placeholder nella Hero Section:

```html
<!-- Da sostituire -->
<i class="fas fa-user-tie text-9xl text-primary/40"></i>

<!-- Con -->
<img src="images/alessandro-donadio.jpg"
     alt="Alessandro Donadio, Psicoterapeuta"
     class="w-full h-full object-cover rounded-full"
     loading="lazy">
```

### Collegare il Form a un Backend

Il form attualmente mostra solo una modale di successo. Per inviare email reali:

**Opzione 1: Formspree**
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**Opzione 2: EmailJS**
Aggiungi EmailJS al progetto e modifica `main.js`:
```javascript
emailjs.send("service_id", "template_id", formData)
```

**Opzione 3: Backend Personalizzato**
Invia i dati a un endpoint PHP/Node.js:
```javascript
fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
})
```

## 🔍 SEO e Accessibilità

### SEO Implementato

- ✅ Meta tag title, description, keywords
- ✅ Heading gerarchici (H1 → H6)
- ✅ URL semantici con anchor (#chi-sono, #contatti, ecc.)
- ✅ Alt text per icone e placeholder immagini
- ✅ Schema markup ready (può essere aggiunto)
- ✅ Sitemap ready (può essere generata)

### Accessibilità (WCAG 2.1 Level AA)

- ✅ Semantica HTML corretta
- ✅ ARIA labels per bottoni e link
- ✅ Focus trap in modal
- ✅ Contrasto colori adeguato
- ✅ Navigazione da tastiera
- ✅ Skip links (può essere aggiunto)
- ✅ Form labels associati correttamente

### Miglioramenti SEO Consigliati

1. **Google Analytics**
```html
<!-- Aggiungi prima di </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

2. **Schema.org Markup per Professionista**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Physician",
  "name": "Alessandro Donadio",
  "jobTitle": "Psicoterapeuta Cognitivo-Comportamentale",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Via Roma 123",
    "addressLocality": "Torino",
    "postalCode": "10100"
  },
  "telephone": "+39-333-123-4567",
  "email": "info@alessandrodonadio.it"
}
</script>
```

3. **Open Graph Meta Tags** (per condivisione social)
```html
<meta property="og:title" content="Alessandro Donadio - Psicoterapeuta">
<meta property="og:description" content="Psicoterapia Cognitivo-Comportamentale">
<meta property="og:image" content="https://tuosito.it/images/og-image.jpg">
```

## 🌐 Browser Supportati

- ✅ Chrome (ultimo + 2 versioni)
- ✅ Firefox (ultimo + 2 versioni)
- ✅ Safari (ultimo + 2 versioni)
- ✅ Edge (ultimo + 2 versioni)
- ✅ Opera (ultimo + 2 versioni)
- ⚠️ Internet Explorer 11 (supporto parziale, sconsigliato)

## 📱 Responsive Breakpoints

Il sito utilizza i breakpoint di Tailwind CSS:

- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 768px (md)
- **Desktop:** 768px - 1024px (lg)
- **Large Desktop:** > 1024px (xl)

## ⚡ Performance

### Ottimizzazioni Implementate

- ✅ CDN per librerie esterne (Tailwind, Font Awesome, Google Fonts)
- ✅ Font loading ottimizzato con `preconnect`
- ✅ Lazy loading ready per immagini
- ✅ Debounce per eventi scroll
- ✅ Intersection Observer per animazioni
- ✅ CSS animations con `will-change` solo quando necessario

### Metriche Previste (Lighthouse)

- **Performance:** 90+ (dipende da hosting e immagini)
- **Accessibility:** 95+
- **Best Practices:** 100
- **SEO:** 100

## 🔒 Privacy e GDPR

Il sito include:
- ✅ Checkbox consenso privacy nel form
- ✅ Informativa sul trattamento dati
- ⚠️ Cookie banner (da aggiungere se si usano analytics)
- ⚠️ Privacy Policy completa (da creare)

### Privacy Policy Consigliata

Crea una pagina `privacy.html` con:
1. Identità del titolare del trattamento
2. Tipologie di dati raccolti
3. Finalità del trattamento
4. Base giuridica
5. Periodo di conservazione
6. Diritti dell'interessato
7. Cookie policy (se applicabile)

## 📝 Note Tecniche

### Validazione Form

Il form include validazione JavaScript per:
- Email (regex pattern)
- Telefono (opzionale, min 8 cifre)
- Campi obbligatori
- Messaggio (min 10 caratteri)
- Checkbox privacy

### Personalizzazione Tailwind

Per usare Tailwind con build personalizzata:

```bash
# Installa Tailwind
npm install -D tailwindcss
npx tailwindcss init

# Crea file CSS
npx tailwindcss -i ./src/input.css -o ./css/output.css --watch
```

## 🤝 Supporto

Per domande o supporto tecnico:
- Consulta questa documentazione
- Verifica il file `TEMPLATE_CONTATTO.md` per esempi
- Rivedi il codice sorgente commentato

## 📄 Licenza

Questo progetto è stato creato per Alessandro Donadio, Psicoterapeuta.

---

**Versione:** 1.0
**Data creazione:** Dicembre 2025
**Ultima modifica:** Dicembre 2025

Realizzato con ❤️ e attenzione ai dettagli.
