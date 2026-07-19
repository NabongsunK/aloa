const Copyable = require("../copyable");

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
    this.CombatPower = data.CombatPower || "";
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

function isDealer(rawData) {
  return !["도화가", "바드", "홀리나이트", "발키리"].includes(
    rawData.ArmoryProfile?.CharacterClassName
  );
}

module.exports = { ArmoryProfile, isDealer };
