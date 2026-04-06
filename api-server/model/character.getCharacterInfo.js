const Copyable = require("./copyable");

class CharacterGetCharacterInfoModel extends Copyable {
  constructor(rawData) {
    super();

    // 데이터 검증 및 기본값 설정
    this._validateData(rawData);

    // 딜러 여부 판단
    const isDealer = this._isDealer(rawData);

    // 원시 데이터를 직접 파싱
    this.ArmoryProfile = new ArmoryProfile(rawData.ArmoryProfile || {});
    this.ArmoryEquipment = this._parseArmoryEquipment(
      rawData.ArmoryEquipment || {},
      isDealer
    );
    this.ArmoryEngraving = this._parseArmoryEngraving(
      rawData.ArmoryEngraving || {}
    );
    this.ArmoryGem = this._parseArmoryGem(rawData.ArmoryGem || {});
    this.ArmoryCard = this._parseArmoryCard(rawData.ArmoryCard || {});
    this.ArkPassive = this._parseArkPassive(rawData.ArkPassive || {});
    this.ArkGrid = new ArkGrid(rawData.ArkGrid || {});
  }

  _validateData(data) {
    if (!data || typeof data !== "object") {
      throw new Error("Invalid data: data must be an object");
    }

    // 필수 필드 검증
    const requiredFields = ["ArmoryProfile"];
    requiredFields.forEach((field) => {
      if (!data[field]) {
        console.warn(`Missing required field: ${field}`);
      }
    });
  }

  _isDealer(rawData) {
    return !["도화가", "바드", "홀리나이트", "발키리"].includes(
      rawData.ArmoryProfile?.CharacterClassName
    );
  }

  _parseArmoryEngraving(row) {
    try {
      if (!row) {
        return [];
      }

      const downEngraving = {
        유물: "전설",
        전설: "영웅",
      };

      let EngravingSum = 0;

      const ret = row.ArkPassiveEffects.map((element) => {
        const retElement = {
          ...element,
          Grade:
            element.Level == 0 ? downEngraving[element.Grade] : element.Grade,
          Level: element.Level == 0 ? 4 : element.Level,
        };

        if (retElement.Grade == "유물") {
          EngravingSum += retElement.Level * 5;
        }

        return retElement;
      });

      ret["EngravingSum"] = EngravingSum;
      return ret;
    } catch (err) {
      throw err;
    }
  }

  _parseArmoryGem(row) {
    try {
      const ret = {
        option: {
          TenGup: 0,
          TenJak: 0,
          GupLevel: 0,
          GupNum: 0,
          JakLevel: 0,
          JakNum: 0,
          level: 0,
          num: 0,
        },
        Gems: [],
      };

      if (!row) {
        return ret;
      }

      row.Gems?.forEach((element) => {
        const dat = JSON.parse(element["Tooltip"]);
        let name = element["Name"].substring(
          element["Name"].indexOf("<FONT CO") + 22,
          element["Name"].indexOf("</FONT>")
        );
        let isGup = name.includes("겁화");
        let isMeul = name.includes("멸화");
        let isJak = name.includes("작열");
        let isHong = name.includes("홍염");
        let level = parseInt(
          dat["Element_001"]["value"]["leftStr0"].split(" ")[1]
        );

        ret.Gems.push({
          name: name,
          isGup: isGup ? 1 : 0,
          isMeul: isMeul ? 1 : 0,
          isJak: isJak ? 1 : 0,
          isHong: isHong ? 1 : 0,
          level: level,
        });

        if (isGup) {
          ret.option.TenGup += 1;
          ret.option.GupLevel += level;
          ret.option.GupNum += 1;
        }
        if (isJak) {
          ret.option.TenJak += 1;
          ret.option.JakLevel += level;
          ret.option.JakNum += 1;
        }
        ret.option.level += level;
        ret.option.num += 1;
      });

      return ret;
    } catch (err) {
      throw err;
    }
  }

  _parseArmoryCard(row) {
    try {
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
        } else if (
          element["Items"][2]["Name"].includes("세상을 구하는 빛 6세트")
        ) {
          AwakeName += "세구빛";
        } else if (element["Items"][2]["Name"].includes("알고 보면 6세트")) {
          AwakeName += "알고보면";
        } else if (
          element["Items"][2]["Name"].includes("너는 계획이 다 있구나 6세트")
        ) {
          AwakeName += "너계획";
        } else if (
          element["Items"][2]["Name"].includes("남겨진 바람의 절벽 6세트")
        ) {
          AwakeName += "남바절";
        } else if (
          element["Items"][2]["Name"].includes("만월의 집행자 6세트")
        ) {
          AwakeName += "만월집";
        } else if (
          element["Items"][2]["Name"].includes("저주받은 인형 6세트")
        ) {
          AwakeName += "저인";
        } else if (element["Items"][2]["Name"].includes("광기의 끝 6세트")) {
          AwakeName += "광끝";
        } else if (element["Items"][2]["Name"].includes("어둠의 군주 6세트")) {
          AwakeName += "어군";
        } else if (
          element["Items"][2]["Name"].includes("잃어버린 고향 6세트")
        ) {
          AwakeName += "잃고향";
        } else if (element["Items"][2]["Name"].includes("기억의 조각 6세트")) {
          AwakeName += "기조";
        } else if (element["Items"][2]["Name"].includes("고독한 기사 6세트")) {
          AwakeName += "고기";
        } else if (
          element["Items"][2]["Name"].includes("파멸의 인도자 6세트")
        ) {
          AwakeName += "파인";
        } else if (element["Items"][2]["Name"].includes("어둠의 군주 6세트")) {
          AwakeName += "어군";
        } else if (
          element["Items"][2]["Name"].includes("잃어버린 고향 6세트")
        ) {
          AwakeName += "잃고향";
        } else if (element["Items"][2]["Name"].includes("기억의 조각 6세트")) {
          AwakeName += "기조";
        } else if (element["Items"][2]["Name"].includes("고독한 기사 6세트")) {
          AwakeName += "고기";
        } else if (
          element["Items"][2]["Name"].includes("파멸의 인도자 6세트")
        ) {
          AwakeName += "파인";
        }
      });

      return { Cards, AwakeCount, AwakeName };
    } catch (err) {
      throw err;
    }
  }

  _parseArkPassive(row) {
    try {
      if (!row) {
        return {
          Title: "",
          진화: 0,
          깨달음: 0,
          도약: 0,
          Points: [],
        };
      }

      const ret = {
        Title: row.Title || "",
        진화: 0,
        깨달음: 0,
        도약: 0,
        Points: row.Points || [],
      };

      row.Points?.forEach((point) => {
        if (point.Name.includes("진화")) {
          ret.진화 = point.Value || 0;
        } else if (point.Name.includes("깨달음")) {
          ret.깨달음 = point.Value || 0;
        } else if (point.Name.includes("도약")) {
          ret.도약 = point.Value || 0;
        }
      });

      return ret;
    } catch (err) {
      throw err;
    }
  }

  _parseArmoryEquipment(row, isDealer = true) {
    try {
      let 전체_초월_등급 = 0;
      let 전체_초월_레벨 = 0;

      let 엘릭서_효과;
      let 엘릭서_레벨 = 0;

      let 방어구_품질 = 0;
      let 악세_품질 = 0;
      let 악세_스탯_품질 = 0;

      const 악세 = {
        목걸이: [
          {
            Name: "",
            Icon: "",
            Grade: "",
            qualityValue: 0,
            statQuality: 0,
            연마_효과: [],
            연마_효과_단축: "",
          },
        ],
        귀걸이: [
          {
            Name: "",
            Icon: "",
            Grade: "",
            qualityValue: 0,
            statQuality: 0,
            연마_효과: [],
            연마_효과_단축: "",
          },
          {
            Name: "",
            Icon: "",
            Grade: "",
            qualityValue: 0,
            statQuality: 0,
            연마_효과: [],
            연마_효과_단축: "",
          },
        ],
        반지: [
          {
            Name: "",
            Icon: "",
            Grade: "",
            qualityValue: 0,
            statQuality: 0,
            연마_효과: [],
            연마_효과_단축: "",
          },
          {
            Name: "",
            Icon: "",
            Grade: "",
            qualityValue: 0,
            statQuality: 0,
            연마_효과: [],
            연마_효과_단축: "",
          },
        ],
      };

      const 장비 = {
        무기: {
          Name: "",
          Icon: "",
          Grade: "",
          qualityValue: 0,
          statQuality: 0,
          연마_효과: [],
          연마_효과_단축: "",
        },
        투구: {
          Name: "",
          Icon: "",
          Grade: "",
          qualityValue: 0,
          statQuality: 0,
          연마_효과: [],
          연마_효과_단축: "",
        },
        상의: {
          Name: "",
          Icon: "",
          Grade: "",
          qualityValue: 0,
          statQuality: 0,
          연마_효과: [],
          연마_효과_단축: "",
        },
        하의: {
          Name: "",
          Icon: "",
          Grade: "",
          qualityValue: 0,
          statQuality: 0,
          연마_효과: [],
          연마_효과_단축: "",
        },
        장갑: {
          Name: "",
          Icon: "",
          Grade: "",
          qualityValue: 0,
          statQuality: 0,
          연마_효과: [],
          연마_효과_단축: "",
        },
        어깨: {
          Name: "",
          Icon: "",
          Grade: "",
          qualityValue: 0,
          statQuality: 0,
          연마_효과: [],
          연마_효과_단축: "",
        },
      };

      const 어빌리티_스톤 = {
        Name: "",
        Icon: "",
        Grade: "",
        qualityValue: 0,
        statQuality: 0,
        연마_효과: [],
        연마_효과_단축: "",
      };

      const 팔찌 = {
        Name: "",
        Icon: "",
        Grade: "",
        qualityValue: 0,
        statQuality: 0,
        연마_효과: [],
        연마_효과_단축: "",
      };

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

      // 실제 장비 파싱 로직
      row.Equipment.forEach((equipment) => {
        const slot = equipment.Type;
        const qualityValue = equipment.QualityValue || 0;
        const statQuality = equipment.StatQuality || 0;

        // 장비별 처리
        if (slot === "무기") {
          장비.무기 = {
            Name: equipment.Name || "",
            Icon: equipment.Icon || "",
            Grade: equipment.Grade || "",
            qualityValue,
            statQuality,
            연마_효과: equipment.EngravingEffects || [],
            연마_효과_단축:
              equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
          };
        } else if (slot === "투구") {
          장비.투구 = {
            Name: equipment.Name || "",
            Icon: equipment.Icon || "",
            Grade: equipment.Grade || "",
            qualityValue,
            statQuality,
            연마_효과: equipment.EngravingEffects || [],
            연마_효과_단축:
              equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
          };
          방어구_품질 += qualityValue;
        } else if (slot === "상의") {
          장비.상의 = {
            Name: equipment.Name || "",
            Icon: equipment.Icon || "",
            Grade: equipment.Grade || "",
            qualityValue,
            statQuality,
            연마_효과: equipment.EngravingEffects || [],
            연마_효과_단축:
              equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
          };
          방어구_품질 += qualityValue;
        } else if (slot === "하의") {
          장비.하의 = {
            Name: equipment.Name || "",
            Icon: equipment.Icon || "",
            Grade: equipment.Grade || "",
            qualityValue,
            statQuality,
            연마_효과: equipment.EngravingEffects || [],
            연마_효과_단축:
              equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
          };
          방어구_품질 += qualityValue;
        } else if (slot === "장갑") {
          장비.장갑 = {
            Name: equipment.Name || "",
            Icon: equipment.Icon || "",
            Grade: equipment.Grade || "",
            qualityValue,
            statQuality,
            연마_효과: equipment.EngravingEffects || [],
            연마_효과_단축:
              equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
          };
          방어구_품질 += qualityValue;
        } else if (slot === "어깨") {
          장비.어깨 = {
            Name: equipment.Name || "",
            Icon: equipment.Icon || "",
            Grade: equipment.Grade || "",
            qualityValue,
            statQuality,
            연마_효과: equipment.EngravingEffects || [],
            연마_효과_단축:
              equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
          };
          방어구_품질 += qualityValue;
        } else if (slot === "목걸이") {
          악세.목걸이[0] = {
            Name: equipment.Name || "",
            Icon: equipment.Icon || "",
            Grade: equipment.Grade || "",
            qualityValue,
            statQuality,
            연마_효과: equipment.EngravingEffects || [],
            연마_효과_단축:
              equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
          };
          악세_품질 += qualityValue;
          악세_스탯_품질 += statQuality;
        } else if (slot === "귀걸이") {
          // 귀걸이는 2개
          if (악세.귀걸이[0].Name === "") {
            악세.귀걸이[0] = {
              Name: equipment.Name || "",
              Icon: equipment.Icon || "",
              Grade: equipment.Grade || "",
              qualityValue,
              statQuality,
              연마_효과: equipment.EngravingEffects || [],
              연마_효과_단축:
                equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
            };
          } else {
            악세.귀걸이[1] = {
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
          악세_품질 += qualityValue;
          악세_스탯_품질 += statQuality;
        } else if (slot === "반지") {
          // 반지는 2개
          if (악세.반지[0].Name === "") {
            악세.반지[0] = {
              Name: equipment.Name || "",
              Icon: equipment.Icon || "",
              Grade: equipment.Grade || "",
              qualityValue,
              statQuality,
              연마_효과: equipment.EngravingEffects || [],
              연마_효과_단축:
                equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
            };
          } else {
            악세.반지[1] = {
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
          악세_품질 += qualityValue;
          악세_스탯_품질 += statQuality;
        } else if (slot === "어빌리티 스톤") {
          어빌리티_스톤 = {
            Name: equipment.Name || "",
            Icon: equipment.Icon || "",
            Grade: equipment.Grade || "",
            qualityValue,
            statQuality,
            연마_효과: equipment.EngravingEffects || [],
            연마_효과_단축:
              equipment.EngravingEffects?.map((e) => e.Name).join(", ") || "",
          };
        } else if (slot === "팔찌") {
          팔찌 = {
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
    } catch (err) {
      throw err;
    }
  }
}

class ArmoryProfile extends Copyable {
  constructor(data) {
    super();
    this.CharacterImage = data.CharacterImage || "";
    this.ExpeditionLevel = data.ExpeditionLevel || "";
    this.PvpGradeName = data.PvpGradeName || "";
    this.TownLevel = data.TownLevel || "";
    this.TownName = data.TownName || "";
    this.Title = data.Title || "";
    this.GuildMemberGrade = data.GuildMemberGrade || "";
    this.GuildName = data.GuildName || "";
    this.UsingSkillPoint = data.UsingSkillPoint || "";
    this.TotalSkillPoint = data.TotalSkillPoint || "";
    this.CombatPower = data.CombatPower || ""; // 전투력 추가
    this.Stats = this._parseStats(data.Stats || []);
    this.Tendencies = this._parseTendencies(data.Tendencies || []);
    this.ServerName = data.ServerName || "";
    this.CharacterName = data.CharacterName || "";
    this.CharacterLevel = data.CharacterLevel || "";
    this.CharacterClassName = data.CharacterClassName || "";
    this.ItemAvgLevel = data.ItemAvgLevel || "";
    this.ItemMaxLevel = data.ItemMaxLevel || "";
  }

  _parseStats(arr) {
    const ret = {
      치명: "",
      특화: "",
      제압: "",
      신속: "",
      인내: "",
      숙련: "",
      "최대 생명력": "",
      공격력: "",
    };

    arr.forEach((element) => {
      if (Object.prototype.hasOwnProperty.call(ret, element.Type)) {
        ret[element.Type] = element.Value || "";
      }
    });

    return ret;
  }
  _parseTendencies(arr) {
    const ret = {
      지성: "",
      담력: "",
      매력: "",
      친절: "",
    };

    arr.forEach((element) => {
      if (Object.prototype.hasOwnProperty.call(ret, element.Type)) {
        ret[element.Type] = element.Point || "";
      }
    });

    return ret;
  }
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

class ArmoryEngraving extends Copyable {
  constructor(data) {
    super();
    // data는 이미 파싱된 배열 형태
    if (Array.isArray(data)) {
      this.ArkPassiveEffects = this._parseArkPassiveEffects(data);
      this.EngravingSum = data.EngravingSum || 0;
    } else {
      this.ArkPassiveEffects = [];
      this.EngravingSum = 0;
    }
  }

  _parseArkPassiveEffects(arr) {
    const ret = [];
    arr.forEach((element) => {
      const { Description, ...filtered } = element;
      ret.push(filtered);
    });

    return ret;
  }
}

class ArmoryGem extends Copyable {
  constructor(data) {
    super();
    this.option = data.option;
    // option: {
    //       TenGup: 0,
    //       TenJak: 0,
    //       GupLevel: 0,
    //       MeulNum: 0,
    //       HongLevel: 0,
    //       HongNum: 0,
    //       level: 0,
    //       num: 0,
    //     }
    this.Gems = data.Gems;
    // Gems: [{ name: 0, isGup: 0, isMeul: 0, isJak: 0, isHong: 0, level: 0 }];
  }
}

class ArmoryCard extends Copyable {
  constructor(data) {
    super();
    this.Cards = data.Cards || [];
    this.AwakeCount = data.AwakeCount || 0;
    this.AwakeName = data.AwakeName || "";
  }
}

class ArkPassive extends Copyable {
  constructor(data) {
    super();
    this.Title = data.Title || ""; // 주 각인
    this.진화 = data.진화 || 0;
    this.깨달음 = data.깨달음 || 0;
    this.도약 = data.도약 || 0;
    this.Points = this._parsePoints(data.Points || []); // 아크패시브 단위
  }

  _parsePoints(points) {
    return points.map((point) => ({
      Name: point.Name || "",
      Value: point.Value || 0,
      Description: point.Description || "",
      Tooltip: point.Tooltip || "",
    }));
  }
}

class ArkGrid extends Copyable {
  constructor(data) {
    super();
    this.Slots = this._parseSlots(data.Slots || []);
  }

  _parseSlots(slots) {
    return slots.map((slot) => ({
      Index: slot.Index || 0,
      Icon: slot.Icon || "",
      Name: slot.Name || "",
      Point: slot.Point || 0,
      Grade: slot.Grade || "",
      Gems: this._parseGems(slot.Gems || []),
    }));
  }

  _parseGems(gems) {
    return gems.map((gem) => ({
      Index: gem.Index || 0,
      Icon: gem.Icon || "",
      IsActive: gem.IsActive || false,
      Grade: gem.Grade || "",
    }));
  }
}

module.exports = CharacterGetCharacterInfoModel;
