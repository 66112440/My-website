import { useState } from "react";

const CLASS_STATS = [
  {
    name: 'นักดาบ (Rune Knight สาย Ignition Break)',
    emoji: '🗡️',
    stats: {
      STR: 120,
      AGI: 100,
      VIT: 100,
      INT: 90,
      DEX: 12,
      LUK: 125
    },
    description: 'เชี่ยวชาญการใช้ดาบและการต่อสู้ตัวต่อตัว',
    priority: ['STR', 'VIT', 'LUK']
  },
  {
    name: 'พ่อค้า (Merchant สาย Axe Tonado)',
    emoji: '💰',
    stats: {
      STR: 120,
      AGI: 100,
      VIT: 120,
      INT: 100,
      DEX: 80,
      LUK: 62
    },
    description: 'เชี่ยวชาญการค้าขายและการสะสมความมั่งคั่ง',
    priority: ['DEX', 'VIT', 'STR']
  },
  {
    name: 'นักบวช (Arch bishop สาย Arbitrium)',
    emoji: '⛪',
    stats: {
      STR: 72,
      AGI: 100,
      VIT: 100,
      INT: 125,
      DEX: 125,
      LUK: 1
    },
    description: 'เชี่ยวชาญการรักษาและการสนับสนุนจิตใจ',
    priority: ['INT', 'VIT', 'DEX']
  },
  {
    name: 'นักธนู (Ranger สาย Arwow Storm)',
    emoji: '🏹',
    stats: {
      STR: 1,
      AGI: 120,
      VIT: 100,
      INT: 120,
      DEX: 120,
      LUK: 40
    },
    description: 'เชี่ยวชาญการใช้ธนูและการโจมตีระยะไกล',
    priority: ['AGI', 'DEX', 'VIT']
  },
  {
    name: 'นักเวท (Warlock สาย Comet)',
    emoji: '🔮',
    stats: {
      STR: 1,
      AGI: 100,
      VIT: 100,
      INT: 120,
      DEX: 120,
      LUK: 90
    },
    description: 'เชี่ยวชาญเวทมนตร์และการโจมตีด้วยเวท',
    priority: ['INT', 'DEX', 'VIT']
  },
  {
    name: 'โจร (Guillotine Cross สาย Cross Impact)',
    emoji: '🗡️',
    stats: {
      STR: 120,
      AGI: 100,
      VIT: 100,
      INT: 20,
      DEX: 20,
      LUK: 125
    },
    description: 'เชี่ยวชาญการโจมตีเร็วและการซ่อนตัว',
    priority: ['AGI', 'STR', 'LUK']
  }
];

export default function Page1() {
  const [selectedClass, setSelectedClass] = useState(null);

  const getStatColor = (value) => {
    if (value >= 8) return 'text-red-500 font-bold';
    if (value >= 6) return 'text-yellow-500';
    if (value >= 4) return 'text-blue-500';
    return 'text-gray-400';
  };

  const statLabels = {
    STR: 'พลัง (Strength)',
    AGI: 'ความนำเร็จ (Agility)',
    VIT: 'ความทนทาน (Vitality)',
    INT: 'สติปัญญา (Intelligence)',
    DEX: 'ความคล่องแคล่ว (Dexterity)',
    LUK: 'ดวง (Luck)'
  };

  return (
    <div className="w-full max-w-6xl p-8 mx-auto bg-gray-900 min-h-screen text-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-red-500 mb-2">📊 ค่าสเตตัสแต่ละอาชีพ</h1>
        <p className="text-gray-400">ค่าสเตตัสที่เหมาะสมสำหรับแต่ละอาชีพใน Ragnarok Online</p>
      </div>

      {/* Stats Guide */}
      <div className="bg-gray-800 p-6 rounded-lg mb-8 border border-green-600">
        <h2 className="text-xl font-bold text-yellow-400 mb-4">📖 ความหมายของสเตตัส</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-red-400 font-bold">STR (พลัง)</p>
            <p className="text-gray-300">ATK,น้ำหนัก</p>
          </div>
          <div>
            <p className="text-red-400 font-bold">AGI (ความนำเร็จ)</p>
            <p className="text-gray-300">ASPD,FLEE,DEF</p>
          </div>
          <div>
            <p className="text-red-400 font-bold">VIT (ความทนทาน)</p>
            <p className="text-gray-300">HP,DEF,MDEF</p>
          </div>
          <div>
            <p className="text-red-400 font-bold">INT (สติปัญญา)</p>
            <p className="text-gray-300">MATK,MDEF,VCT,SP</p>
          </div>
          <div>
            <p className="text-red-400 font-bold">DEX (ความคล่องแคล่ว)</p>
            <p className="text-gray-300">RATK,HIT,VCT</p>
          </div>
          <div>
            <p className="text-red-400 font-bold">LUK (ดวง)</p>
            <p className="text-gray-300">ATK,MATK,Hit,Cri Rate,PD</p>
          </div>
        </div>
      </div>

      {/* Class Selection */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-yellow-400 mb-6">🎭 เลือกอาชีพเพื่อดูรายละเอียด</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {CLASS_STATS.map((cls, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedClass(idx)}
              className={`p-4 rounded-lg border-2 transition-all text-center ${
                selectedClass === idx
                  ? 'border-yellow-400 bg-yellow-900'
                  : 'border-gray-700 bg-gray-800 hover:border-red-500'
              }`}
            >
              <div className="text-3xl mb-2">{cls.emoji}</div>
              <div className="font-bold text-sm">{cls.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Stats View */}
      {selectedClass !== null && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Class Info */}
          <div className="bg-gray-800 p-6 rounded-lg border border-yellow-400">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl">{CLASS_STATS[selectedClass].emoji}</div>
              <div>
                <h3 className="text-2xl font-bold text-yellow-400">{CLASS_STATS[selectedClass].name}</h3>
                <p className="text-gray-400">{CLASS_STATS[selectedClass].description}</p>
              </div>
            </div>

            <div className="bg-gray-700 p-4 rounded mb-6">
              <h4 className="text-red-400 font-bold mb-3">⭐ ลำดับความสำคัญของสเตตัส</h4>
              <div className="flex gap-2 flex-wrap">
                {CLASS_STATS[selectedClass].priority.map((stat, idx) => (
                  <div key={idx} className="bg-red-600 px-3 py-1 rounded-full text-sm font-bold">
                    {idx + 1}. {stat}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Table */}
          <div className="bg-gray-800 p-6 rounded-lg border border-yellow-400">
            <h4 className="text-yellow-400 font-bold mb-4 text-lg">📈 ค่าสเตตัสที่แนะนำ</h4>
            <div className="space-y-3">
              {Object.entries(CLASS_STATS[selectedClass].stats).map(([key, value]) => (
                <div key={key}>
                  <div className="flex justify-between items-center mb-1 gap-3">
                    <span className="text-gray-300 text-xs font-semibold flex-shrink-0 w-32">{statLabels[key]}</span>
                    <div className="flex-1 min-w-0">
                      <div className="w-full bg-gray-700 rounded-full h-2.5">
                        <div
                          className={`h-2.5 rounded-full transition-all ${
                            value >= 8 ? 'bg-red-500' :
                            value >= 6 ? 'bg-yellow-500' :
                            value >= 4 ? 'bg-blue-500' :
                            'bg-gray-500'
                          }`}
                          style={{ width: `${(value / 125) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className={`text-sm font-bold flex-shrink-0 ${getStatColor(value)}`}>{value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Stats Comparison Table */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-yellow-400 mb-6">📊 เปรียบเทียบค่าสเตตัสทั้งหมด</h2>
        <div className="overflow-x-auto bg-gray-800 rounded-lg border border-gray-700">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700 bg-gray-700">
                <th className="px-4 py-3 text-left font-bold text-yellow-400">อาชีพ</th>
                <th className="px-4 py-3 text-center font-bold text-red-400">STR</th>
                <th className="px-4 py-3 text-center font-bold text-blue-400">AGI</th>
                <th className="px-4 py-3 text-center font-bold text-green-400">VIT</th>
                <th className="px-4 py-3 text-center font-bold text-purple-400">INT</th>
                <th className="px-4 py-3 text-center font-bold text-yellow-400">DEX</th>
                <th className="px-4 py-3 text-center font-bold text-pink-400">LUK</th>
              </tr>
            </thead>
            <tbody>
              {CLASS_STATS.map((cls, idx) => (
                <tr key={idx} className="border-b border-gray-700 hover:bg-gray-700 transition-colors">
                  <td className="px-4 py-3 font-bold text-yellow-300">{cls.emoji} {cls.name}</td>
                  <td className={`px-4 py-3 text-center font-bold ${getStatColor(cls.stats.STR)}`}>{cls.stats.STR}</td>
                  <td className={`px-4 py-3 text-center font-bold ${getStatColor(cls.stats.AGI)}`}>{cls.stats.AGI}</td>
                  <td className={`px-4 py-3 text-center font-bold ${getStatColor(cls.stats.VIT)}`}>{cls.stats.VIT}</td>
                  <td className={`px-4 py-3 text-center font-bold ${getStatColor(cls.stats.INT)}`}>{cls.stats.INT}</td>
                  <td className={`px-4 py-3 text-center font-bold ${getStatColor(cls.stats.DEX)}`}>{cls.stats.DEX}</td>
                  <td className={`px-4 py-3 text-center font-bold ${getStatColor(cls.stats.LUK)}`}>{cls.stats.LUK}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tips */}
      <div className="mt-8 bg-blue-900 p-6 rounded-lg border border-blue-500">
        <h3 className="text-yellow-400 font-bold mb-3">💡 เคล็ดลับการสร้างตัวละคร</h3>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>✓ ให้ความสำคัญกับสเตตัสที่อาชีพของคุณเหมาะสม</li>
          <li>✓ เบสิคถ้าเพิ่ม VIT เสมอเพื่อให้มี HP มาก</li>
          <li>✓ ลองปรับตามสไตล์การเล่นของคุณ</li>
          <li>✓ สามารถรีสเตตได้ผ่านการ Reset ของเกม</li>
        </ul>
      </div>
    </div>
  );
}