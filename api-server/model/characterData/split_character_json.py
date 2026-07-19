#!/usr/bin/env python3
"""Lost Ark 캐릭터 응답 JSON을 charaterData 폴더의 섹션별 파일로 분리합니다.

사용 예:
  python split_character_json.py character.json
  python split_character_json.py character.json -o ./charaterData
  type character.json | python split_character_json.py -
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

# API 키 → 저장 파일명 (기존 profile.json / equipment.json 규칙에 맞춤)
KEY_TO_FILENAME = {
    "ArmoryProfile": "profile.json",
    "ArmoryEquipment": "equipment.json",
    "ArmoryEngraving": "engraving.json",
    "ArmoryCard": "card.json",
    "ArmoryGem": "gem.json",
    "Collectibles": "collectibles.json",
    "ArkPassive": "arkPassive.json",
    "ArkGrid": "arkGrid.json",
}


def load_json(source: str) -> dict:
    if source == "-":
        raw = sys.stdin.read()
    else:
        raw = Path(source).read_text(encoding="utf-8-sig")

    data = json.loads(raw)
    if not isinstance(data, dict):
        raise ValueError("최상위 JSON은 object 여야 합니다.")
    return data


def split_character_json(data: dict, out_dir: Path) -> list[Path]:
    out_dir.mkdir(parents=True, exist_ok=True)
    written: list[Path] = []

    for key, filename in KEY_TO_FILENAME.items():
        if key not in data:
            print(f"[skip] {key} 없음")
            continue

        path = out_dir / filename
        path.write_text(
            json.dumps(data[key], ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        written.append(path)
        print(f"[ok]   {key} → {path}")

    unknown = sorted(set(data.keys()) - set(KEY_TO_FILENAME.keys()))
    for key in unknown:
        # PascalCase → camelCase 파일명
        filename = (key[0].lower() + key[1:] if key else "unknown") + ".json"
        path = out_dir / filename
        path.write_text(
            json.dumps(data[key], ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        written.append(path)
        print(f"[new]  {key} → {path}")

    return written


def main() -> int:
    parser = argparse.ArgumentParser(
        description="캐릭터 JSON을 charaterData 섹션 파일로 분리"
    )
    parser.add_argument(
        "input",
        help="입력 JSON 파일 경로 (stdin은 -)",
    )
    parser.add_argument(
        "-o",
        "--out-dir",
        type=Path,
        default=Path(__file__).resolve().parent,
        help="출력 디렉터리 (기본: 이 스크립트가 있는 charaterData)",
    )
    args = parser.parse_args()

    try:
        data = load_json(args.input)
        written = split_character_json(data, args.out_dir)
    except Exception as exc:  # noqa: BLE001 - CLI에서 한 줄로 보여주기
        print(f"[error] {exc}", file=sys.stderr)
        return 1

    print(f"완료: {len(written)}개 파일 저장 → {args.out_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
