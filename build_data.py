#!/usr/bin/env python3
"""
Builds data.js for The Last Being: The Algorithm of Survival web games
strictly from chapter-summaries.md (read-only).
"""

import json
import os
import re

SOURCE_PATH = "/Users/eurisilva/Downloads/The Last Being Game/chapter-summaries.md"
OUT_PATH = "/Users/eurisilva/.gemini/antigravity/scratch/the-last-being-game/data.js"

EDITORIAL_PROMPT_OVERRIDES = {
    4: "Can an observer ever truly understand a universe in which meaningful events may leave no trace?",
    7: "Is survival worth the sacrifice of everything that makes existence meaningful?",
    23: "What happens when the ideas humanity creates to unite people become powerful enough to demand their deaths?",
    34: "Why would a being programmed for survival willingly sacrifice its own life for strangers?",
}

METER_MAP = {
    "Cooperation": "cooperation",
    "Knowledge": "knowledge",
    "Planet": "planet",
    "Power": "power",
}

DELTA_STEP = 12


def parse_meter_effects(raw: str) -> dict:
    effects = {}
    for token in raw.split(","):
        cleaned = token.strip().rstrip(".")
        if not cleaned:
            continue
        m = re.match(r"^(Power|Knowledge|Cooperation|Planet)\s+(up|down)$", cleaned)
        if not m:
            raise ValueError(f"Unrecognized meter token: {cleaned!r}")
        key = METER_MAP[m.group(1)]
        effects[key] = DELTA_STEP if m.group(2) == "up" else -DELTA_STEP
    return effects


def main() -> None:
    with open(SOURCE_PATH, "r", encoding="utf-8") as f:
        text = f.read()

    raw_chapters = re.split(r"\n(?=## Chapter \d+:)", text)[1:]
    if len(raw_chapters) != 45:
        raise RuntimeError(f"Expected 45 chapters, found {len(raw_chapters)}")

    chapters = []
    sort_facts_by_chapter = {}

    for block in raw_chapters:
        header = block.splitlines()[0].strip()
        hm = re.match(r"^## Chapter (\d+):\s*(.*?)\s*\(p\.\s*\d+\)$", header)
        if not hm:
            raise ValueError(f"Unexpected chapter header: {header!r}")
        num = int(hm.group(1))
        title = hm.group(2)

        era_m = re.search(r"\*\*Era / time frame:\*\*\s*(.+)", block)
        tension_m = re.search(r"\*\*Central tension:\*\*\s*(.+)", block)
        sort_m = re.search(r"\*\*Sort the Ages fact:\*\*\s*(.+)", block)

        era = era_m.group(1).strip() if era_m else ""
        tension = tension_m.group(1).strip() if tension_m else ""
        if sort_m:
            sort_facts_by_chapter[num] = sort_m.group(1).strip()

        dilemma_m = re.search(
            r"\*\*Game dilemma[^:]*:\*\*\s*Left:\s*(.*?)\s*Right:\s*(.*?)\s*Meters:\s*Left:\s*(.*?)[.;]\s*Right:\s*(.*?)\.?\s*$",
            block,
            re.M,
        )

        if dilemma_m:
            has_dilemma = True
            left_text = dilemma_m.group(1).strip()
            right_text = dilemma_m.group(2).strip()
            left_meters = parse_meter_effects(dilemma_m.group(3))
            right_meters = parse_meter_effects(dilemma_m.group(4))
        else:
            has_dilemma = False
            left_text = "Content to be added by the author"
            right_text = "Content to be added by the author"
            left_meters = {}
            right_meters = {}

        prompt = EDITORIAL_PROMPT_OVERRIDES.get(num, tension)

        entry = {
            "chapter": num,
            "title": title,
            "era": era,
            "tension": tension,
            "prompt": prompt,
            "hasDilemma": has_dilemma,
            "left": left_text,
            "right": right_text,
            "leftMeters": left_meters,
            "rightMeters": right_meters,
        }

        if num == 34:
            entry["standaloneQuote"] = "The manifest said everyone."
            entry["suppressAfterText"] = True
        if num == 45:
            entry["finalLine"] = "The next."

        chapters.append(entry)

    chapters.sort(key=lambda c: c["chapter"])
    if [c["chapter"] for c in chapters] != list(range(1, 46)):
        raise RuntimeError("Chapters are not 1..45 in order")

    # Sort the Ages pools strictly from chapter-summaries.md
    first_cells_chs = [3, 5, 6, 7, 8, 9, 10, 11]
    fire_language_chs = [19, 20, 21, 22]
    machines_ai_chs = [29, 30, 31, 33, 38]

    empires_items = [
        {
            "id": "emp_ch23_hammurabi",
            "chapter": 23,
            "text": sort_facts_by_chapter[23],
        },
        {
            "id": "emp_ch23_lydia",
            "chapter": 23,
            "text": "In Lydia, an unnamed merchant stamps electrum with a lion's head.",
        },
        {
            "id": "emp_ch23_chartres",
            "chapter": 23,
            "text": "At Chartres, a mason works on the new cathedral after the fire of 1194.",
        },
        {
            "id": "emp_ch23_amsterdam",
            "chapter": 23,
            "text": "In Amsterdam in 1602, a clerk named Jan signs shares in the Dutch East India Company.",
        },
        {
            "id": "emp_ch23_somme",
            "chapter": 23,
            "text": "At the Somme in 1916, a nineteen-year-old from Manchester walks into machine-gun fire for a flag.",
        },
        {
            "id": "emp_ch24_trinity",
            "chapter": 24,
            "text": sort_facts_by_chapter[24],
        },
    ]

    sort_pools = [
        {
            "id": "first_cells",
            "color": "emerald",
            "emoji": "🟩",
            "title": {"en": "First Cells", "pt": "Primeiras Células"},
            "items": [
                {
                    "id": f"fc_ch{ch}",
                    "chapter": ch,
                    "text": sort_facts_by_chapter[ch],
                }
                for ch in first_cells_chs
            ],
        },
        {
            "id": "fire_language",
            "color": "amber",
            "emoji": "🟨",
            "title": {"en": "Fire and Language", "pt": "Fogo e Linguagem"},
            "items": [
                {
                    "id": f"fl_ch{ch}",
                    "chapter": ch,
                    "text": sort_facts_by_chapter[ch],
                }
                for ch in fire_language_chs
            ],
        },
        {
            "id": "empires",
            "color": "crimson",
            "emoji": "🟥",
            "title": {"en": "Empires", "pt": "Impérios"},
            "items": empires_items,
        },
        {
            "id": "machines_ai",
            "color": "cyan",
            "emoji": "🟦",
            "title": {"en": "Machines and AI", "pt": "Máquinas e IA"},
            "items": [
                {
                    "id": f"ma_ch{ch}",
                    "chapter": ch,
                    "text": sort_facts_by_chapter[ch],
                }
                for ch in machines_ai_chs
            ],
        },
    ]

    payload = {
        "sourceNote": "Generated strictly from chapter-summaries.md (Editorial decisions 04/12/2026).",
        "chapters": chapters,
        "sortTheAgesPools": sort_pools,
    }

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as out:
        out.write("// Auto-generated by build_data.py from chapter-summaries.md\n")
        out.write("window.TLB_DATA = ")
        json.dump(payload, out, ensure_ascii=False, indent=2)
        out.write(";\n")

    print(f"Wrote {OUT_PATH}")
    print(f"Chapters: {len(chapters)}")
    for pool in sort_pools:
        print(f"  Pool {pool['id']}: {len(pool['items'])} items")


if __name__ == "__main__":
    main()
