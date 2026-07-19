const Copyable = require("../copyable");

const CARD_SET_SHORT_NAMES = [
  ["세상을 구하는 빛 6세트", "세구빛"],
  ["알고 보면 6세트", "알고보면"],
  ["너는 계획이 다 있구나 6세트", "너계획"],
  ["남겨진 바람의 절벽 6세트", "남바절"],
  ["만월의 집행자 6세트", "만월집"],
  ["저주받은 인형 6세트", "저인"],
  ["광기의 끝 6세트", "광끝"],
  ["어둠의 군주 6세트", "어군"],
  ["잃어버린 고향 6세트", "잃고향"],
  ["기억의 조각 6세트", "기조"],
  ["고독한 기사 6세트", "고기"],
  ["파멸의 인도자 6세트", "파인"],
];

function parseArmoryCard(row) {
  if (!row) {
    return { Cards: [], AwakeCount: 0, AwakeName: "" };
  }

  var AwakeCount = 0;
  var AwakeName = "";
  const Cards = [];

  row.Cards?.forEach((element) => {
    const { Slot, Tooltip, ...filtered } = element;
    Cards.push(filtered);
    AwakeCount += element["AwakeCount"];
  });

  row.Effects.forEach((element) => {
    if (!element["Items"][2]) {
      return;
    }

    const effectName = element["Items"][2]["Name"];
    for (const [fullName, shortName] of CARD_SET_SHORT_NAMES) {
      if (effectName.includes(fullName)) {
        AwakeName += shortName;
        break;
      }
    }
  });

  return { Cards, AwakeCount, AwakeName };
}

class ArmoryCard extends Copyable {
  constructor(data) {
    super();
    this.Cards = data.Cards || [];
    this.AwakeCount = data.AwakeCount || 0;
    this.AwakeName = data.AwakeName || "";
  }
}

module.exports = { parseArmoryCard, ArmoryCard };
