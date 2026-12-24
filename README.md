
# Worldfolio

**Your Minecraft Worlds, Organized.**

Worldfolio is an open-source desktop application designed to help Minecraft Java Edition players manage, protect, explore, and document their worlds.

Built with a local-first philosophy, Worldfolio aims to give every Minecraft world a place of its own — from long-term survival worlds to creative projects and treasured memories.

> Every world has a story.

## Project Status

<sub>Early development · Pre-alpha</sub>

Worldfolio is currently in its early development stage. The desktop application foundation and initial user interface are in place.

Core features such as world scanning, backup management, and world exploration are planned but not yet implemented.

Expect frequent changes as the project evolves.

## Vision

Minecraft worlds are more than save files. They are collections of creations, adventures, and memories.

Worldfolio aims to provide a unified desktop experience for:

- **Manage** — Organize and browse local Minecraft worlds.
- **Protect** — Create backups and safely restore worlds.
- **Explore** — Discover world information, terrain, and locations.
- **Document** — Record builds, coordinates, screenshots, and stories.
- **Share** — Prepare portable world archives and showcase projects.

## Planned Features

| Feature | Description | Status |
|---|---|---|
| World Library | Browse and organize local worlds | Planned |
| World Scanning | Detect Minecraft Java Edition saves | Planned |
| World Metadata | Display version, game mode, size, and other information | Planned |
| Backup Management | Create, browse, and restore backups | Planned |
| World Explorer | Explore terrain, dimensions, and locations | Planned |
| World Notes | Document builds, coordinates, and memories | Planned |
| World Inspector | Inspect world data and potential issues | Planned |
| World Export | Export portable world archives and documentation | Planned |

Features and priorities may change during development.

## Design Philosophy

Worldfolio follows several core principles:

- **Local-first:** Your worlds remain on your device by default.
- **Privacy-focused:** No mandatory account or cloud upload for core functionality.
- **Non-destructive:** Original world files should never be silently overwritten or deleted.
- **Modular:** Designed to support future extensions and integrations.
- **Portable:** World archives should remain useful beyond a single application installation.

## Technology Stack

| Technology | Purpose |
|---|---|
| Tauri 2 | Desktop application framework |
| React | User interface |
| TypeScript | Frontend development |
| Rust | Native application logic |
| SQLite | Planned local data storage |

## Development

### Prerequisites

The development environment requires:

- Node.js
- npm
- Rust and Cargo
- Platform-specific dependencies required by Tauri

### Run Locally

Clone the repository:

```bash
git clone https://github.com/XiaoLongShu/Worldfolio.git
cd Worldfolio
```

Install frontend dependencies:

```bash
cd apps/desktop
npm install
```

Start the development application:

```bash
npm run tauri dev
```

Development instructions may evolve as the project grows.

## Roadmap

### Phase 1 — Foundation
- [x] Initialize the repository
- [x] Set up the Tauri 2 + React + TypeScript application
- [x] Create the initial desktop interface
- [ ] Establish the application architecture

### Phase 2 — World Management
- [ ] Detect local Minecraft installations
- [ ] Scan and index Minecraft worlds
- [ ] Display world metadata
- [ ] Implement search, filtering, and organization

### Phase 3 — World Protection
- [ ] Implement manual backups
- [ ] Add backup history
- [ ] Implement safe restoration
- [ ] Introduce automated backup policies

### Phase 4 — Exploration and Documentation
- [ ] Add world exploration tools
- [ ] Support coordinates and location markers
- [ ] Introduce world notes and build records
- [ ] Support screenshots and attachments

### Phase 5 — Sharing and Expansion
- [ ] Export portable world archives
- [ ] Improve cross-platform support
- [ ] Explore community sharing capabilities

The roadmap is an evolving plan, not a release commitment.

## Contributing

Contributions, suggestions, and discussions are welcome.

Whether you are a developer, a Minecraft player, or simply someone who cares about preserving virtual worlds, your feedback can help shape Worldfolio.

Please feel free to open an issue to report bugs, suggest features, or discuss ideas.

Contribution guidelines will be added as the project matures.

## License

Worldfolio is intended to be released under the **Apache License 2.0**.

See [LICENSE](LICENSE) for details.

---

<p align="center">
  Made for Minecraft players, builders, and explorers.
  <br />
  <strong>Every world has a story.</strong>
</p>
