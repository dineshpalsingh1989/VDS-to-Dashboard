# VDS-to-Dashboard 2.0

*Plug-and-play vibration monitoring and diagnostics for the Wilcoxon VDS130.*

<p align="center"><img src="docs/images/v2-cartoon.svg" alt="Cartoon: sensors on a motor feel the vibration, the Wilcoxon VDS130 measures it and sends it over MQTT to the brain, VDS-to-Dashboard, which says All good" width="820"></p>

[![GitHub checks](https://github.com/dineshpalsingh1989/VDS-to-Dashboard/actions/workflows/checks.yml/badge.svg)](https://github.com/dineshpalsingh1989/VDS-to-Dashboard/actions/workflows/checks.yml)
[Download for Linux](https://github.com/dineshpalsingh1989/VDS-to-Dashboard/releases/latest) ·
[Container package](https://github.com/dineshpalsingh1989/VDS-to-Dashboard/pkgs/container/wilcoxon-vds) ·
[Source ZIP](https://github.com/dineshpalsingh1989/VDS-to-Dashboard/archive/refs/heads/main.zip) ·
**[Try the live demo →](https://dineshpalsingh1989.github.io/VDS-to-Dashboard/)** ·
**Version 2.0** ([new: AI results page](#new-in-20-see-what-the-ai-is-doing), [what's different from 1.x](#what-is-different-from-1x), [release notes](docs/release-notes.md))

Connect a VDS130 to your MQTT broker, allow it on the dashboard, and it starts
running: live readings for every channel, trends, spectra and waveforms, alarms,
history, backups, and Modbus TCP / OPC UA for your PLC or SCADA. On a Cytron IRIV
Edge AI it also learns each machine's normal vibration and explains in plain words
when something changes.

![Home in 2.0: dark menu and top bar, unit, sensor and alarm counts at a glance](docs/images/v2-home.png)

## How it connects: from vibration to the brain

```mermaid
flowchart LR
    subgraph Plant["🏭 Your machine"]
        S1["📳 Accelerometer<br/>drive end"]
        S2["📳 Accelerometer<br/>non-drive end"]
        S3["📳 Accelerometers<br/>pump / fan"]
        T["⏱️ Speed sensor<br/>(tachometer)"]
    end
    subgraph VDS["📦 Wilcoxon VDS130"]
        V["Reads 4 channels + speed<br/>RMS, peak, spectrum, waveform"]
    end
    subgraph Brain["🧠 VDS-to-Dashboard 2.0 (the brain)"]
        I["Check every message"] --> DB[("SQLite<br/>history")]
        DB --> AL["🔔 Alarms +<br/>Health agents"]
        DB --> AN["📈 Analysis<br/>trend, spectrum, waveform"]
        DB --> AI["🤖 AI advisor<br/>(IRIV Edge AI)"]
    end
    S1 & S2 & S3 & T -->|"vibration signal"| V
    V -->|"MQTT (Wi-Fi / Ethernet)"| B["📡 MQTT broker"] --> I
    AN --> UI["💻 Browser / 📱 phone"]
    AL --> UI
    AI -->|"plain-language findings"| UI
    Brain -->|"Modbus TCP / OPC UA"| PLC["🏗️ PLC / SCADA"]
    Brain -->|"daily report + backup"| R["📄 Reports"]
```

1. **Sensors** on the machine feel the vibration; a speed sensor counts the turns.
2. The **Wilcoxon VDS130** turns that into readings (RMS, peak, spectrum, waveform)
   and publishes them over **MQTT**.
3. **VDS-to-Dashboard** is the brain: it checks and stores every reading, raises
   alarms, draws the analysis, and on an IRIV Edge AI learns the machine and explains
   changes in plain words. It only advises; it never controls the machine.

## Everything 2.0 can do

```mermaid
mindmap
  root((VDS-to-Dashboard 2.0))
    Live
      Home card per channel
      Units, sensors, alarms count
      Speed RPM card
      Works on a phone
    Analysis
      Trend of 6 readings
      Spectrum Hz and CPM
      Bearing fault lines BPFO BPFI BSF FTF
      Waveform, impacts, orbit, zoom
      Waterfall and CSV
    Alarms
      Thresholds per channel
      Hysteresis and persistence
      Acknowledge events
      Health agents
    Data
      SQLite history
      Daily reports
      Verified backups
      Retention control
    Connect
      MQTT in
      Modbus TCP out
      OPC UA out
      Plug and play VDS130
    AI on IRIV Edge
      Learns normal
      Plain-language findings
      Compares sensors on a machine
      Hailo HAT neural check
    New in 2.0
      New dark look
      Analyze button
      AI results page
      Asset card
      Expand trend
```

| Area | What it does |
| --- | --- |
| **Plug and play** | A new VDS130 appears on the VDS130 page; click **Allow** and it runs. |
| **Home** | Live card per channel: velocity, acceleration, status (fresh, stale, warning, alert), speed, AI status. |
| **Analysis** | Trend, spectrum (acceleration, velocity, envelope) with bearing defect lines, waveform with turn markers and impact finder, orbit, waterfall, CSV. |
| **Alarms** | Per-channel thresholds with hysteresis and persistence; events kept and acknowledged. |
| **Health agents** | Connectivity, stale sensors, data quality, disk space, baseline changes. |
| **History and reports** | History Explorer with CSV export, daily reports, verified database backups. |
| **PLC / SCADA** | Modbus TCP and OPC UA with values, data age, validity and communication status. |
| **Settings** | Device, MQTT, Ethernet, Modbus TCP, OPC UA, Data storage, Database & files, Debug log. |
| **Users** | Administrator and read-only viewer; viewers cannot change settings or delete data. |
| **AI (IRIV Edge AI)** | Learns each machine's normal, explains findings in plain words, learns from your feedback, Hailo AI HAT+ second opinion. The **AI results** page shows that the AI is working, every sensor's result, and why a sensor has no result yet. |
| **Install and update** | One-line install on 64-bit Linux, one-command update that keeps your data. |

### New in 2.0: see what the AI is doing

On an IRIV Edge AI, a new **AI results** page (menu, or click the **AI findings** tile
on Home) answers three questions at a glance:

1. **Is the AI working?** A green bar says "AI is working. Last check 4 s ago" with how
   many channels it watches. If the AI advisor stops, the bar turns red, says how long
   ago, and gives the command to restart it. Cards then say "AI not running" instead
   of showing old results.
2. **What did it find?** One card per sensor, in plain words: "The AI thinks the outer
   ring (outer race) of bearing 6205-2RS is starting to wear: very likely (100%)", or
   "No problem found". **Why?** opens the evidence, the picture and what to do.
3. **No result? Why not?** Every sensor without a result says why: AI switched off,
   setup missing (and which details), still learning ("12/48 samples and 3/12 h"),
   or waiting for readings.

![AI results: the AI is working, 3 sensors found something, 2 have no problem, with Why? and AI setup on each card](docs/images/ai-results.png)

### What is different from 1.x

| | 1.x | **2.0** |
| --- | --- | --- |
| **Look** | Light grey menu and top bar | Dark top bar and menu, teal accent, rounder cards |
| **Version shown** | Not shown | Version badge in the top bar |
| **Open the analysis** | Only from a channel card on Home | Also the **Analyze** button in the top bar, from any page |
| **Analysis page header** | Breadcrumb and channel name | Plus an **asset card**: machine, site, serial number, sensor position, live dot |
| **Overall values** | Folded away, every channel marked live | Open by default, a **green or red dot** per channel shows if it is really live |
| **Trend chart** | 220 px high | 360 px, with **Expand trend** to full screen (Esc to close) |
| **AI results** (IRIV) | Hover the brain icon on each card | **AI results** page: AI working or stopped, every result, and why there is none |
| **Your data** | | Kept: database, recordings, backups, settings, AI learning. Nothing to migrate |

Update an existing install with `bash scripts/update.sh` (or run the one-line installer again).

### New in 2.0

- **New look.** Dark top bar and menu, a teal accent, rounder cards and the version
  number in the header. Every page and feature from 1.x is still there.
- **Analyze button** in the top bar opens the full analysis from any page.
- **Asset card on the analysis page.** The machine, site, sensor serial number and
  position, with a green or red dot that shows whether the channel is live.
- **Overall values open by default**, with a live dot per channel.
- **Bigger trend** with an **Expand trend** button for full-screen viewing (Esc to close).

![Analysis in 2.0: asset card, overall values for every channel, trend chips](docs/images/v2-analysis.png)

<sub>All screenshots use synthetic data from the built-in demo, not measurements from production equipment.</sub>

## Contents

- [How it connects](#how-it-connects-from-vibration-to-the-brain) · [Everything 2.0 can do](#everything-20-can-do)
- [Quick start](#quick-start) · [Update](#update-in-one-command) · [Connect a VDS130](#connect-a-vds130-plug-and-play)
- [What you get](#what-you-get) · [AI on the IRIV Edge AI](#ai-on-the-cytron-iriv-edge-ai) · [How it works](#how-it-works)
- [Data and storage](#data-and-storage) · [Settings reference](#settings-reference) · [Development](#development)

## Quick start

On any 64-bit Linux computer (PC, server, Raspberry Pi OS 64-bit or a Cytron IRIV
Edge AI), paste this one line:

```bash
curl -fsSL https://raw.githubusercontent.com/dineshpalsingh1989/VDS-to-Dashboard/main/scripts/install.sh | bash
```

It installs Docker if needed, downloads the latest release (2.0) (checksum checked),
starts the dashboard with a new administrator password, and tells you where to log
in. On an IRIV Edge AI it also installs the AI. Run the same line again to update.

Then open **http://127.0.0.1:8050**, sign in as `admin` (the password is in
`~/vds-to-dashboard/.env`: `grep VDS_ADMIN_PASSWORD ~/vds-to-dashboard/.env`), add
your broker under **Settings > MQTT**, and allow your VDS130 when it appears.

Prefer to read a script before running it? Download it first:
`curl -fsSLO https://raw.githubusercontent.com/dineshpalsingh1989/VDS-to-Dashboard/main/scripts/install.sh`,
look at it, then `bash install.sh`. Options: `--dir PATH`, `--iriv`, `--no-iriv`,
`--build` (build here instead of downloading the image).

<details>
<summary>Other ways to install: git clone, release download, prebuilt image, Windows, IRIV Edge AI</summary>

**Git clone**

```bash
git clone https://github.com/dineshpalsingh1989/VDS-to-Dashboard.git
cd VDS-to-Dashboard
bash scripts/linux-start.sh
```

**Release download with checksum**

```bash
curl -fLO https://github.com/dineshpalsingh1989/VDS-to-Dashboard/releases/latest/download/wilcoxon-vds-linux.tar.gz
curl -fLO https://github.com/dineshpalsingh1989/VDS-to-Dashboard/releases/latest/download/SHA256SUMS
sha256sum --ignore-missing -c SHA256SUMS
tar -xzf wilcoxon-vds-linux.tar.gz && cd wilcoxon-vds
bash scripts/linux-start.sh
```

**Prebuilt image** (no build on the device): `bash scripts/linux-start.sh --image`
pulls `ghcr.io/dineshpalsingh1989/wilcoxon-vds:latest` without a login.

**Cytron IRIV Edge AI**: `bash iriv-edge/install.sh`. It also installs the AI advisor
and, when an AI HAT+ is fitted, the Hailo software. See [iriv-edge/README.md](iriv-edge/README.md).

**Windows (for testing)**: install Python 3.14, then
`python -m venv .venv`, `.venv\Scripts\python -m pip install -r requirements.txt`,
`.venv\Scripts\python app.py`.

**Remote Linux host**: run `ssh -L 8050:127.0.0.1:8050 user@host` on your computer and
open the same address locally. For permanent remote access, put HTTPS in front.

</details>

## Update in one command

Run the install line again, or inside the install folder:

```bash
bash scripts/update.sh
```

It fetches the latest version (with `git pull`, or by downloading and checking the
latest release), then restarts the dashboard the same way you started it. Your
`.env`, the database, recordings, backups and the AI's learning are kept. On an
IRIV Edge AI it also updates and restarts the AI advisor.

## Connect a VDS130 (plug and play)

1. Point the VDS130's MQTT output at your broker, and the dashboard at the same
   broker (**Settings > MQTT**).
2. When the unit publishes for the first time, Home shows **"New VDS130 found"**.
   Open **VDS130**, check the serial number, and click **Allow**.
3. With its next message the unit appears on Home and starts running. Click
   **Block** for a unit you do not want; its messages are ignored.

Nothing an unknown unit sends is stored or shown before you allow it. Units that
already sent data before this feature existed are allowed automatically.

![VDS130 page: a new unit waiting for approval, and every unit's status](docs/images/vds130.png)

## What you get

### Home: everything live

One card per channel with velocity, acceleration and the other readings the VDS
sends, a status pill (fresh, stale, warning, alert), the speed card, and an
overview of units, live sensors, alarms and AI findings. Home redraws only when new
data arrives, and it works on a phone too.

<p align="center"><img src="docs/images/mobile.png" alt="Home on a phone" width="260"></p>

### Analysis: click Spectrum or Waveform on any channel

The full analysis opens for that channel, starting on the **live** reading:

- **Trend** of any reading (Acc RMS, Vel RMS, peak, displacement, crest factor,
  standard deviation). Click any moment to open the spectrum and waveform saved
  closest to it; one of each is kept every 30 minutes for 90 days.
- **Spectrum** in acceleration, velocity (mm/s) or envelope, with Hz and CPM, the
  strongest peaks named, running-speed harmonics, and the bearing's defect
  frequencies (BPFO, BPFI, BSF, FTF). Type the bearing number, for example 6205-2RS,
  and the lines appear. Fault lines follow the part: a motor shows no gear or blade
  pass.
- **Waveform** with RMS, peak, crest factor and kurtosis, a line at every shaft turn,
  an **impact finder** ("81 impacts, every 11.2 ms = 89.0 Hz: BPFO"), an earlier
  waveform behind today's, zoom to 1 or 5 turns, and an **orbit** when a horizontal
  and a vertical sensor sit at the same bearing.
- **Waterfall** of recent spectra, CSV download, and a searchable bearing database.

| Spectrum with fault lines | Waveform with turns and impacts |
| --- | --- |
| ![Spectrum with bearing defect lines, harmonics and named peaks](docs/images/analysis-spectrum.png) | ![Waveform zoomed to five turns with turn markers and impacts named as BPFO](docs/images/analysis-waveform.png) |

### Alarms, history and reports

- **Alarm management**: per-channel, measurement-aware thresholds with hysteresis and
  persistence; events are kept and can be acknowledged.
- **History Explorer**: trends and CSV export. **Reports and backups**: daily reports
  and verified database backups.
- **Health Agents**: connectivity, stale sensors, data quality, disk space and
  baseline changes.
- **Modbus TCP and OPC UA**: chosen values plus data age, validity and communication
  status for your PLC or SCADA.
- **Settings**: Device (serial number, uptime, memory, storage, CPU, IP), MQTT,
  Ethernet, Modbus TCP, OPC UA, Data storage, **Database & files**, Debug log.

![Alarm settings and a warning event with measurement context](docs/images/alarm-management.png)

## AI on the Cytron IRIV Edge AI

On an IRIV Edge AI the dashboard gains an AI that runs quietly in the background and
never controls a machine:

- **Learns each machine's normal** spectrum, envelope, waveform and readings, then
  watches for change. It does not start until it knows the machine type, power and
  foundation (which give the ISO 20816 / 10816 class) and the running speed.
- **AI results page** shows that the AI is running (last check time), what it found on
  every sensor in plain words, and why a sensor has no result yet.
- **Each channel card** shows a brain (AI off, needs setup, learning 40 %, watching,
  or the fault found), a gear for the **AI setup**, and a **bell** that flashes when
  there is a finding.
- **The bell explains in plain words**: what the AI thinks is wrong and how sure it
  is, what changed ("at 88.8 Hz the vibration went from 0.42 to 2.6 mm/s, about
  6 times normal"), a picture of normal against now, why, what to do, and buttons to
  confirm, reject or mark as repaired. That feedback teaches it.
- **Compares the sensors on one machine** (axial against radial, vertical against
  horizontal, drive end against free end) for misalignment, looseness and where the
  source is.
- **Neural second opinion** on the Hailo AI HAT+, or the processor when there is no HAT.

| The bell: why the AI thinks there is an issue | AI setup with ISO class and sensor positions |
| --- | --- |
| ![AI explanation with plain-language diagnosis, changed peaks circled and feedback buttons](docs/images/ai-explanation.png) | ![AI setup window with ISO zones and a drawing of motor, coupling and driven part](docs/images/ai-setup.png) |

Try it on any computer, no hardware needed:

```bash
python iriv-edge/demo/run_demo.py      # simulated plant, opens on http://127.0.0.1:8060
```

Details: [iriv-edge/README.md](iriv-edge/README.md).

## How it works

```mermaid
flowchart LR
    Sensors["IEPE sensors + tachometer"] --> VDS["Wilcoxon VDS130"]
    VDS -->|MQTT| Broker["Your MQTT broker"]
    Broker --> App["VDS-to-Dashboard"]
    App --> DB[("SQLite database")]
    App --> UI["Browser: Home, Analysis, Alarms"]
    DB --> Analysis["Alarms, history, health checks"]
    App --> Gateway["Modbus TCP / OPC UA"] --> PLC["PLC / SCADA"]
    DB --> AI["AI advisor (IRIV Edge AI only)"] -->|findings| UI
```

The VDS publishes to your broker. The dashboard checks every message, keeps its
measurement settings (unit, filter, detection, sensor), and stores it in SQLite.
Message parsing follows the
[VDS130 setup manual, page 10](https://wilcoxon.com/wp-content/uploads/2026/03/VDS130-setup-instructions-97047A.pdf).
Missing readings stay missing rather than becoming zero, and invalid array lengths
are reported, not plotted.

<p align="center"><img src="docs/images/wilcoxon-vds130.jpg" alt="Wilcoxon VDS130" width="320"></p>

## Data and storage

- **Database**: SQLite in WAL mode: one crash-safe file, no database server to run.
  **Settings > Database & files** shows the file, its tables and sizes, what is kept
  for how long, and (on IRIV) where the AI keeps its files.

  ![Settings, Database and files: the SQLite file, tables, retention and folders](docs/images/settings-database.png)
- **Backups**: a verified copy of the database every day in `backups/`, plus manual
  backups from **Reports and backups**. Copy them off the device too.
- **Retention**: readings, recordings and acknowledged alarms are kept until you set
  `VDS_TREND_RETENTION_DAYS`, `VDS_RAW_RETENTION_DAYS` or `VDS_ALARM_RETENTION_DAYS`.
  Data covered by an active recording is never pruned.
- **Restore**: stop the dashboard, keep the current database, place a verified backup
  at `<VDS_DATA_DIR>/vibration_trends.db` without old `-wal`/`-shm` files, and start it.
- **Docker**: data lives in the named volume at `/data`. `docker compose ... down`
  keeps it; do not add `--volumes` unless you mean to delete it.

## Settings reference

Set these in `.env` (Docker) or the environment.

| Variable | Default | Purpose |
| --- | --- | --- |
| `VDS_ADMIN_USER` / `VDS_ADMIN_PASSWORD` | admin / generated | Administrator login (required for remote access) |
| `VDS_VIEWER_USER` / `VDS_VIEWER_PASSWORD` | viewer / empty | Optional read-only login |
| `VDS_HOST` / `VDS_PORT` | 127.0.0.1 / 8050 | Address and port of the dashboard |
| `VDS_BIND_ADDRESS` | 127.0.0.1 | Address Docker publishes the dashboard on |
| `VDS_DEVICE_APPROVAL` | 1 | A new VDS waits on the VDS130 page until allowed; 0 accepts every unit |
| `VDS_DATA_DIR` | device_data | Database, backups and reports |
| `VDS_CONFIG_DIR` | app folder | MQTT and Modbus configuration |
| `VDS_SNAPSHOT_INTERVAL_S` / `VDS_SNAPSHOT_RETENTION_DAYS` | 1800 / 90 | Saved spectra and waveforms for the analysis history |
| `VDS_TREND_RETENTION_DAYS` | 0 (keep) | Overall readings |
| `VDS_RAW_RETENTION_DAYS` | 0 (keep) | Recorded waveforms and spectra |
| `VDS_ALARM_RETENTION_DAYS` | 0 (keep) | Acknowledged alarm events |
| `VDS_PROTOCOL_HOST` / `VDS_MODBUS_PORT` | 127.0.0.1 / 502 | Modbus and OPC UA interface; use 1502 unprivileged |
| `VDS_EDGE_AI` | 0 | 1 on IRIV Edge AI: AI setup, findings and learning samples |
| `VDS_LEARNING_INTERVAL_S` / `VDS_LEARNING_RETENTION_HOURS` | 600 / 6 | AI learning samples per channel |
| `VDS_START_MODE` | set by the launcher | `build` or `image`, so `update.sh` restarts the same way |

**Access and safety**

- Viewers can look but cannot change settings, delete data, allow units or give AI
  feedback; the server enforces this.
- Use HTTPS through a reverse proxy for remote access.
- OPC UA is anonymous and Modbus has no login: bind them to a trusted OT network
  only. They are monitoring interfaces, not machine protection.
- Modbus values are big-endian IEEE-754 float32, two holding registers each.
- The AI and health checks are advisory and never issue machine commands.

## Development

```bash
python -m venv .venv && .venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m unittest discover -s tests -v        # no broker, PLC or sensor needed
.venv/bin/python app.py                                   # http://127.0.0.1:8050
python -m http.server 8080 --directory demo               # the static public demo
```

- Code: `app.py` (services and Home), `vds_dashboard/` (pages, database, analysis,
  AI views), `iriv-edge/` (AI advisor, neural model, IRIV installer), `docker/`, `scripts/`.
- `replay.py` replays captured MQTT messages into a fresh database for commissioning tests.
- Every push to `main` runs the [checks](.github/workflows/checks.yml) on Linux AMD64 and
  ARM64, builds and tests the container, publishes the container package, and
  rebuilds the [public demo](.github/workflows/demo.yml). A `v*` tag publishes a release.
- `AGENTS.md` holds the rules for coding assistants working on this repository.
- PyModbus stays pinned to 2.5.3 until a tested v3 migration exists.

Licensed under MIT; see [LICENSE](LICENSE).
