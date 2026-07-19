const Copyable = require("../copyable");

function emptySlotItem() {
  return {
    Name: "",
    Icon: "",
    Grade: "",
    qualityValue: 0,
    statQuality: 0,
    연마_효과: [],
    연마_효과_단축: "",
  };
}

function toSlotItem(equipment, qualityValue, statQuality) {
  return {
    Name: equipment.Name || "",
    Icon: equipment.Icon || "",
    Grade: equipment.Grade || "",
    qualityValue,
    statQuality,
    연마_효과: equipment.EngravingEffects || [],
    연마_효과_단축:
      equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
  };
}

function emptyResult() {
  return {
    전체_초월_등급: 0,
    전체_초월_레벨: 0,
    엘릭서_효과: undefined,
    엘릭서_레벨: 0,
    방어구_품질: 0,
    악세_품질: 0,
    악세_스탯_품질: 0,
    악세: {
      목걸이: [emptySlotItem()],
      귀걸이: [emptySlotItem(), emptySlotItem()],
      반지: [emptySlotItem(), emptySlotItem()],
    },
    장비: {
      무기: emptySlotItem(),
      투구: emptySlotItem(),
      상의: emptySlotItem(),
      하의: emptySlotItem(),
      장갑: emptySlotItem(),
      어깨: emptySlotItem(),
    },
    어빌리티_스톤: emptySlotItem(),
    팔찌: emptySlotItem(),
  };
}

function parseArmoryEquipment(row, isDealer = true) {
  void isDealer;

  const result = emptyResult();
  let {
    전체_초월_등급,
    전체_초월_레벨,
    엘릭서_효과,
    엘릭서_레벨,
    방어구_품질,
    악세_품질,
    악세_스탯_품질,
    악세,
    장비,
    어빌리티_스톤,
    팔찌,
  } = result;

  if (!row || !row.Equipment) {
    return {
      전체_초월_등급,
      전체_초월_레벨,
      엘릭서_효과,
      엘릭서_레벨,
      방어구_품질,
      악세_품질,
      악세_스탯_품질,
      악세,
      장비,
      어빌리티_스톤,
      팔찌,
    };
  }

  const armorSlots = ["투구", "상의", "하의", "장갑", "어깨"];

  row.Equipment.forEach((equipment) => {
    const slot = equipment.Type;
    const qualityValue = equipment.QualityValue || 0;
    const statQuality = equipment.StatQuality || 0;
    const item = toSlotItem(equipment, qualityValue, statQuality);

    if (slot === "무기") {
      장비.무기 = item;
    } else if (armorSlots.includes(slot)) {
      장비[slot] = item;
      방어구_품질 += qualityValue;
    } else if (slot === "목걸이") {
      악세.목걸이[0] = item;
      악세_품질 += qualityValue;
      악세_스탯_품질 += statQuality;
    } else if (slot === "귀걸이") {
      if (악세.귀걸이[0].Name === "") {
        악세.귀걸이[0] = item;
      } else {
        악세.귀걸이[1] = item;
      }
      악세_품질 += qualityValue;
      악세_스탯_품질 += statQuality;
    } else if (slot === "반지") {
      if (악세.반지[0].Name === "") {
        악세.반지[0] = item;
      } else {
        악세.반지[1] = item;
      }
      악세_품질 += qualityValue;
      악세_스탯_품질 += statQuality;
    } else if (slot === "어빌리티 스톤") {
      어빌리티_스톤 = item;
    } else if (slot === "팔찌") {
      팔찌 = item;
    }
  });

  return {
    전체_초월_등급,
    전체_초월_레벨,
    엘릭서_효과,
    엘릭서_레벨,
    방어구_품질,
    악세_품질,
    악세_스탯_품질,
    악세,
    장비,
    어빌리티_스톤,
    팔찌,
  };
}

class ArmoryEquipment extends Copyable {
  constructor(data) {
    super();
    this.전체_초월_등급 = data.전체_초월_등급;
    this.전체_초월_레벨 = data.전체_초월_레벨;
    this.엘릭서_효과 = data.엘릭서_효과;
    this.엘릭서_레벨 = data.엘릭서_레벨;
    this.방어구_품질 = data.방어구_품질;
    this.악세_품질 = data.악세_품질;
    this.악세_스탯_품질 = data.악세_스탯_품질;
    this.악세 = data.악세;
    this.장비 = data.장비;
    this.어빌리티_스톤 = data.어빌리티_스톤;
    this.팔찌 = data.팔찌;
  }
}

module.exports = { parseArmoryEquipment, ArmoryEquipment };
