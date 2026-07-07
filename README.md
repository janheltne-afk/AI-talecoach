# AI Speech Coach

En lokal AI-talecoach som hjelper deg å bli bedre på presentasjoner, pitching,
historiefortelling, LinkedIn-videoer, punchlines, kroppsspråk og håndbruk.

Du filmer deg selv mens du øver. Verktøyet analyserer opptaket lokalt på din
maskin — transkript, taletempo, mulige fyllord, pauser og stillbilder — og en
AI-coach gjør rådataene om til konkret tilbakemelding: omskrevet manus,
sceneanvisninger, kroppsspråkråd og en treningsplan til neste opptak.

## Personvern og lovlighet

**Dette verktøyet er kun ment for å analysere dine egne treningsvideoer, eller
opptak der alle som er med vet at de blir filmet.** Det inneholder ingen
skjult opptaksfunksjon, ingen overvåkning og ingen bakgrunnslogging — og skal
heller aldri brukes slik. Å filme folk uten samtykke kan være ulovlig.

All analyse skjer lokalt. Ingenting sendes noe sted, med mindre du selv velger
å bruke en AI-leverandør (OpenAI/Anthropic) — da sendes transkript, metrikk og
et utvalg stillbilder til den leverandøren. Med `--provider manual` eller
`--provider ollama` forlater ingenting maskinen din.

## Hva appen gjør

- Henter lyd fra videoen (ffmpeg)
- Transkriberer lokalt med faster-whisper (norsk som standard)
- Beregner taletempo (ord/min), teller *mulige* fyllord og finner pauser
- Henter stillbilder med faste intervaller (OpenCV)
- Lager tidslinje (`timeline.json`/`.jsonl`/`.md`) og HTML-rapport
- AI-coach som gir: hovedbudskap, poengsummer, topp 3 forbedringer,
  tidsstemplet coaching, omskrevet manus, manus med sceneanvisninger,
  punchline-alternativer, bedre åpninger/avslutninger og treningsplan

## Hva appen IKKE gjør

- Ingen skjult eller automatisk opptak — du filmer selv, med det du vil
- Ingen skylagring, ingen innlogging, ingen betaling (lokal førsteversjon)
- Ingen ekte bevegelsesanalyse — kroppsspråkråd baseres på stillbilder, og
  AI-en instrueres til å si «Basert på bildene ...» i stedet for å late som
  den ser bevegelse
- Dømmer ikke «ja» og «da» som feil — de telles bare som *mulige* fyllord

## Installasjon

Krav: **Python 3.11+** og **ffmpeg**.

### 1. ffmpeg

- macOS: `brew install ffmpeg`
- Ubuntu/Debian: `sudo apt install ffmpeg`
- Windows: `winget install ffmpeg` (eller last ned fra [ffmpeg.org](https://ffmpeg.org),
  og legg `bin`-mappen i PATH)

### 2. Python-oppsett (macOS/Linux)

```bash
git clone <repo-url>
cd AI-talecoach
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
pip install -e .
```

### 3. Python-oppsett (Windows)

```powershell
git clone <repo-url>
cd AI-talecoach
py -3.11 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
pip install -e .
```

Får du feil om skriptkjøring i PowerShell:
`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

> Første gang du kjører `analyze` lastes whisper-modellen ned automatisk
> (ca. 460 MB for `small`). Etter det virker transkriberingen uten nett.

## Bruk

### 1. Analyser et opptak

Legg videoen i `input/`-mappen og kjør:

```bash
python -m speech_coach.cli analyze input/my_speech.mp4 --out output/session_01 --frame-interval 2 --model small --language no
```

Alle flaggene er valgfrie utenom `--out`:

| Flagg | Standard | Forklaring |
|---|---|---|
| `--frame-interval` | 2 | sekunder mellom hvert stillbilde |
| `--model` | small | whisper-modell: tiny/base/small/medium/large-v3 |
| `--language` | no | språkkode (f.eks. `en` for engelsk) |
| `--pause-threshold` | 1.2 | minste stillhet (sek) som regnes som pause |

Dette lager i `output/session_01/`:

```
audio.wav                 lydsporet
frames/frame_XXXX.jpg     stillbilder (tidspunkt i filnavnet)
timeline.jsonl            ett event per linje
timeline.json             metadata + alle events
timeline.md               lesbar rapport med tidslinje
report.html               samme som HTML — åpne i nettleser
ai_prompt.md              ferdig prompt for manuell AI-analyse
```

### 2a. Coach — manuelt (gratis, ingen nøkler)

```bash
python -m speech_coach.cli coach output/session_01 --provider manual
```

Genererer en gjennomarbeidet `ai_prompt.md`. Åpne filen, følg instruksjonene
øverst (last opp `timeline.md` + noen bilder fra `frames/`), og lim prompten
inn i ChatGPT, Claude eller Gemini.

### 2b. Coach — OpenAI

```bash
export OPENAI_API_KEY=sk-...
python -m speech_coach.cli coach output/session_01 --provider openai --model gpt-4o
```

Sender transkript, metrikk og opptil 6 stillbilder (vision).

### 2c. Coach — Anthropic (Claude)

```bash
export ANTHROPIC_API_KEY=sk-ant-...
python -m speech_coach.cli coach output/session_01 --provider anthropic --model claude-opus-4-8
```

Sender transkript, metrikk og opptil 6 stillbilder (vision).

### 2d. Coach — Ollama (lokalt)

```bash
ollama serve            # i et annet vindu
ollama pull llama3.1
python -m speech_coach.cli coach output/session_01 --provider ollama --model llama3.1
```

Tekstbasert som standard. Vision-modeller (f.eks. `llava`) får også bildene.
Adressen kan overstyres med miljøvariabelen `OLLAMA_URL`.

Alle API-leverandørene lager disse filene i sesjonsmappen:

```
feedback.json               strukturert tilbakemelding
feedback.md                 lesbar rapport
feedback.html               åpne i nettleser (poeng, coaching, bilder, manus)
improved_script.md          hele manuset omskrevet
stage_directions_script.md  manus med sceneanvisninger i klammer
next_practice_plan.md       3 konkrete øvelser til neste opptak
```

### 3. Regenerer rapporter

```bash
python -m speech_coach.cli render output/session_01
```

Bygger `timeline.md`, `report.html`, `ai_prompt.md` — og feedback-filene på
nytt hvis `feedback.json` finnes.

## Slik tolker du tilbakemeldingen

- **Main message / Top 3 fixes** — start her. Fiks maks tre ting per opptak.
- **Poengsummer** — sammenlign med deg selv over tid, ikke med en fasit.
- **Mulige fyllord** — «ja» og «da» er ofte helt naturlige. Se på segmentene
  og vurder hvert tilfelle: svekker ordet poenget, eller er det bare naturlig
  talemål?
- **Pauser** — pauser er ikke feil! En bevisst pause før hovedpoenget gir
  tyngde. Sjekk om pausene dine er plassert med vilje.
- **Kroppsspråk/hender** — husk at rådene bygger på stillbilder. Bruk dem som
  hypoteser og sjekk selv i videoen.
- **Stage directions-manuset** — dette er treningsverktøyet: les det høyt med
  instruksjonene i klammene, og film et nytt opptak.

## Begrensninger

- Transkriptkvaliteten avhenger av whisper-modellen og lydkvaliteten
  (`--model medium` gir bedre norsk enn `small`, men er tregere)
- Segmentgrenser fra whisper er omtrentlige — WPM per segment er et estimat
- Kroppsspråk- og håndanalyse er basert på stillbilder, ikke bevegelse
- Fyllordtelling er ordlistebasert og kjenner ikke kontekst
- AI-tilbakemelding er forslag — behold din egen stemme

## Veikart (ikke implementert ennå)

- MediaPipe-basert hånd- og kroppsanalyse (ekte bevegelsesdata)
- Live opptaksmodus
- Lokalt dashbord for å sammenligne økter
- Fremgangssporing over tid
- Punchline-detektor
- Automatisk kobling mot slides/video
- Direkte multimodal analyse (video inn til OpenAI/Claude/Gemini)
- Supabase-lagring (valgfritt)
- Next.js-frontend
- PDF-eksport
- Øktscore over tid

## Utvikling

```bash
pip install -r requirements.txt
python -m pytest
```

Prosjektstruktur:

```
src/speech_coach/
  cli.py            kommandoene analyze/coach/render
  audio.py          ffmpeg-lydekstraksjon
  video.py          OpenCV-bildeekstraksjon
  transcription.py  faster-whisper
  metrics.py        ord, WPM, fyllord, pauser
  timeline.py       tidslinjebygging og -lagring
  report.py         timeline.md + report.html
  prompts.py        ai_prompt.md-generator
  coach/
    base.py             SessionData + leverandør-grensesnitt
    prompt_builder.py   system-/brukerprompt for API-leverandører
    feedback_schema.py  skjema, JSON-uthenting, validering
    feedback_writer.py  feedback.json/md/html + manusfiler
    providers/          manual, openai, anthropic, ollama
tests/              pytest-tester
```
