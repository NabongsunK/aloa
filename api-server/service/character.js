const CharacterGetExpeditionModel = require("../model/character.getExpedition");
const CharacterGetCharacterInfoModel = require("../model/character.getCharacterInfo");

class CharacterService {
  constructor(expeditionRepo, characterInfoRepo, arkPassiveRepo) {
    this.expeditionRepo = expeditionRepo;
    this.characterInfoRepo = characterInfoRepo;
    this.arkPassiveRepo = arkPassiveRepo;
  }

  async getExpedition(characterName) {
    try {
      const res = await this.expeditionRepo(characterName);
      if (!res || !res.length) {
        throw new Error("캐릭터 닉네임을 찾을 수 없습니다.");
      }

      const data = new CharacterGetExpeditionModel(await _processData(res));
      return data;
    } catch (err) {
      throw err;
    }

    function _sortData(arr) {
      return arr.sort((a, b) => {
        const aItemMaxLevel = parseFloat(
          (a["ItemMaxLevel"] || "0").replace(/,/g, "")
        );
        const bItemMaxLevel = parseFloat(
          (b["ItemMaxLevel"] || "0").replace(/,/g, "")
        );

        if (aItemMaxLevel < bItemMaxLevel) return 1;
        if (aItemMaxLevel > bItemMaxLevel) return -1;
        if (a["CharacterName"] > b["CharacterName"]) return 1;
        return -1;
      });
    }

    async function _processData(arr) {
      if (!Array.isArray(arr) || arr.length === 0) return;

      let topItem = null;
      const serverData = {
        루페온: [],
        카단: [],
        카마인: [],
        실리안: [],
        아만: [],
        카제로스: [],
        아브렐슈드: [],
        니나브: [],
      };

      arr.forEach((element) => {
        if (!topItem) {
          topItem = element;
        }

        const serverName = element.ServerName;
        if (serverData[serverName]) {
          serverData[serverName].push(element);
        }
      });

      return {
        server: topItem.ServerName,
        루페온: _sortData(serverData.루페온),
        카단: _sortData(serverData.카단),
        카마인: _sortData(serverData.카마인),
        실리안: _sortData(serverData.실리안),
        아만: _sortData(serverData.아만),
        카제로스: _sortData(serverData.카제로스),
        아브렐슈드: _sortData(serverData.아브렐슈드),
        니나브: _sortData(serverData.니나브),
      };
    }
  }

  async getCharacterInfo(characterName) {
    try {
      const rawData = await this.characterInfoRepo(characterName);
      if (!rawData) {
        throw new Error("캐릭터 정보를 가져올 수 없습니다.");
      }

      // Model에서 모든 파싱 처리
      return new CharacterGetCharacterInfoModel(rawData);
    } catch (err) {
      throw err;
    }
  }

  async isArkPassive(characterName) {
    try {
      const res = await this.arkPassiveRepo(characterName);
      return res;
    } catch (err) {
      throw err;
    }
  }
}

module.exports = CharacterService;
