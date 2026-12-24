# Adding Future Subjects to CharuStack

Each subject lives cleanly in its own folder under `subjects/` so no core portal files need to be rewritten.

| Code | Short Name | Full Name | Folder | Status |
|---|---|---|---|---|
| `MSUD104` | `MC II (T)` | Mathematics for Computing-II | `subjects/msud104/` | Coming Soon |
| `CEUC104` | `OOP` | Object Oriented Programming | `subjects/oop/` | **Active** |
| `MEUD101` | `EOE` | Elements of Engineering | `subjects/meud101/` | Coming Soon |
| `CLUV101` | `ES` | Environmental Sciences | `subjects/cluv101/` | Coming Soon |
| `CSUC102` | `DE` | Digital Electronics | `subjects/csuc102/` | Coming Soon |
| `ITUS103` | `FDM` | Fundamentals of Data Management | `subjects/itus103/` | Coming Soon |

## How to Activate a Subject

1. Copy the subject's static website folder into `subjects/<id>/` (with its own `index.html`).
2. Open `data/subjects.js` and update that subject entry:
   - Set `status: "active"`
   - Set `moduleUrl: "subjects/<id>/index.html"`
3. Optional: add a small `portal-bridge.js` inside that subject (modeled on `subjects/oop/js/portal-bridge.js`) to sync `Theory` / `Practical` navigation and progress counts with the CharuStack breadcrumb bar.
