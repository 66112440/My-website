import { useState } from "react";

const MONSTERS = [
  {
    id: 1,
    name: ' (Poring)',
    emoji: '🟡',
    level: 1,
    hp: 40,
    attack: 8,
    defense: 0,
    location: 'ทุกแห่ง',
    drop: ['Jellopy', 'Red Potion'],
    description: 'มอนเตอร์เบื้องต้นที่พบทั่วไป สีชมพูน่ารัก แต่อันตราย',
    difficulty: '⭐'
  },
  {
    id: 2,
    name: ' (Skeleton)',
    emoji: '💀',
    level: 10,
    hp: 150,
    attack: 25,
    defense: 5,
    location: 'Graveyard, Payon Dungeon',
    drop: ['Bone, Skull', 'Short Sword'],
    description: 'มอนเตอร์ที่มีกระดูก ปรากฏในพื้นที่สุสานและชั้นใต้ดิน',
    difficulty: '⭐⭐'
  },
  {
    id: 3,
    name: ' (Ant)',
    emoji: '🐜',
    level: 8,
    hp: 100,
    attack: 20,
    defense: 2,
    location: 'Ant Dungeon',
    drop: ['Ant Antenna', 'Insect Feeler'],
    description: 'มอนเตอร์ในอพยพของมด ออกแรงและทำงานเป็นกลุ่ม',
    difficulty: '⭐⭐'
  },
  {
    id: 4,
    name: ' (Goblin)',
    emoji: '👹',
    level: 12,
    hp: 200,
    attack: 30,
    defense: 8,
    location: 'Prontera Field, Payon Field',
    drop: ['Scythe', 'Leather Jacket'],
    description: 'มอนเตอร์ที่มีสติปัญญา มักมีอาวุธและเกราะ',
    difficulty: '⭐⭐'
  },
  {
    id: 5,
    name: ' (Hornet)',
    emoji: '🐝',
    level: 15,
    hp: 250,
    attack: 35,
    defense: 10,
    location: 'Prontera Dungeon',
    drop: ['Bee Sting', 'Wasp Stinger'],
    description: 'มอนเตอร์ที่บินได้ มีความเร็วสูง ใช้เวทมนตร์',
    difficulty: '⭐⭐⭐'
  },
  {
    id: 6,
    name: ' (YOYO)',
    emoji: '🐵',
    level: 18,
    hp: 300,
    attack: 40,
    defense: 12,
    location: 'Monkey Village',
    drop: ['Banana', 'Monkey Tail'],
    description: 'มอนเตอร์ที่ชอบเล่นห่อและกระโดด มีความคล่องแคล่ว',
    difficulty: '⭐⭐⭐'
  },
  {
    id: 7,
    name: ' (Kobold)',
    emoji: '👺',
    level: 20,
    hp: 350,
    attack: 45,
    defense: 15,
    location: 'Kobold Dungeon',
    drop: ['Cobaltite Ore', 'Leather Armor'],
    description: 'มอนเตอร์ที่แข็งแกร่ง ใช้อาวุธทรงตัวเองได้ดี',
    difficulty: '⭐⭐⭐'
  },
  {
    id: 8,
    name: ' (Orc)',
    emoji: '🗡️',
    level: 25,
    hp: 450,
    attack: 55,
    defense: 20,
    location: 'Orc Dungeon',
    drop: ['Orc Tusks', 'Zephyrus Bow'],
    description: 'มอนเตอร์ชั้นสูง เป็นศัตรูที่ยากต่อการเอาชนะ',
    difficulty: '⭐⭐⭐⭐'
  },
  {
    id: 9,
    name: ' (Drake)',
    emoji: '🐉',
    level: 35,
    hp: 800,
    attack: 70,
    defense: 30,
    location: 'Dragon Dungeon',
    drop: ['Dragon Scale', 'Dragon\'s Breath'],
    description: 'มอนเตอร์ตำนานที่มีพลังมหาศาล ต้องการทีมสำหรับสู้',
    difficulty: '⭐⭐⭐⭐⭐'
  },
  {
    id: 10,
    name: ' (Lich)',
    emoji: '👻',
    level: 40,
    hp: 1000,
    attack: 80,
    defense: 35,
    location: 'Amatsu Dungeon',
    drop: ['Mystic Amulet', 'Sage\'s Robe'],
    description: 'มอนเตอร์ปีศาจที่ใช้เวทมนตร์ อันตรายมากที่สุด',
    difficulty: '⭐⭐⭐⭐⭐'
  }
];

const BOSS_MONSTERS = [
  {
    name: 'Poring King',
    emoji: '👑',
    location: 'Prontera Field',
    hp: 5000,
    reward: 'Crown of Poring'
  },
  {
    name: 'Dark Lord',
    emoji: '👿',
    location: 'Dark Dungeon',
    hp: 8000000,
    reward: 'Dark Lord\'s Armor'
  },
  {
    name: 'Phreeoni',
    emoji: '🐺',
    location: 'Mountain Cave',
    hp: 100000000,
    reward: 'Phreeoni\'s Mane'
  },
  {
    name: 'Eddga',
    emoji: '🦁',
    location: 'Wolf Cave',
    hp: 120000000,
    reward: 'Eddga\'s Tail'
  }
];

export default function Page2() {
  const [selectedMonster, setSelectedMonster] = useState(null);
  const [filterLevel, setFilterLevel] = useState('all');

  const filteredMonsters = filterLevel === 'all' 
    ? MONSTERS 
    : MONSTERS.filter(m => {
        if (filterLevel === 'easy') return m.level <= 10;
        if (filterLevel === 'medium') return m.level > 10 && m.level <= 25;
        if (filterLevel === 'hard') return m.level > 25;
      });

  return (
    <div className="w-full max-w-6xl p-8 mx-auto bg-gray-900 min-h-screen text-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-red-500 mb-2">👹 มอนเตอร์ Ragnarok Online 👹</h1>
        <p className="text-gray-400">ข้อมูลละเอียดเกี่ยวกับมอนเตอร์ในเกม</p>
      </div>

      {/* Filter Buttons */}
      <div className="mb-8 flex gap-4">
        <button
          onClick={() => setFilterLevel('all')}
          className={`px-4 py-2 rounded-lg font-bold transition-all ${
            filterLevel === 'all'
              ? 'bg-yellow-500 text-black'
              : 'bg-gray-700 text-white hover:bg-gray-600'
          }`}
        >
          ทั้งหมด
        </button>
        <button
          onClick={() => setFilterLevel('easy')}
          className={`px-4 py-2 rounded-lg font-bold transition-all ${
            filterLevel === 'easy'
              ? 'bg-green-500 text-black'
              : 'bg-gray-700 text-white hover:bg-gray-600'
          }`}
        >
          ⭐ ง่าย (Lv 1-10)
        </button>
        <button
          onClick={() => setFilterLevel('medium')}
          className={`px-4 py-2 rounded-lg font-bold transition-all ${
            filterLevel === 'medium'
              ? 'bg-blue-500 text-black'
              : 'bg-gray-700 text-white hover:bg-gray-600'
          }`}
        >
          ⭐⭐ ปานกลาง (Lv 11-25)
        </button>
        <button
          onClick={() => setFilterLevel('hard')}
          className={`px-4 py-2 rounded-lg font-bold transition-all ${
            filterLevel === 'hard'
              ? 'bg-red-500 text-black'
              : 'bg-gray-700 text-white hover:bg-gray-600'
          }`}
        >
          ⭐⭐⭐ ยาก (Lv 26+)
        </button>
      </div>

      {/* Monsters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {filteredMonsters.map(monster => (
          <button
            key={monster.id}
            onClick={() => setSelectedMonster(monster)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selectedMonster?.id === monster.id
                ? 'border-yellow-400 bg-gray-700'
                : 'border-gray-700 bg-gray-800 hover:border-red-500'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-3xl">{monster.emoji}</div>
              <div className="text-yellow-400 text-sm font-bold">Lv {monster.level}</div>
            </div>
            <h3 className="font-bold text-white">{monster.name}</h3>
            <p className="text-gray-400 text-sm">HP: {monster.hp}</p>
            <p className="text-gray-400 text-sm">{monster.difficulty}</p>
          </button>
        ))}
      </div>

      {/* Monster Details */}
      {selectedMonster && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left Side - Info */}
          <div className="bg-gray-800 p-6 rounded-lg border border-yellow-400">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-6xl">{selectedMonster.emoji}</div>
              <div>
                <h2 className="text-3xl font-bold text-yellow-400">{selectedMonster.name}</h2>
                <p className="text-gray-400">ระดับ {selectedMonster.level}</p>
              </div>
            </div>

            <p className="text-gray-300 mb-6 text-lg italic">{selectedMonster.description}</p>

            <div className="bg-gray-700 p-4 rounded-lg">
              <h4 className="text-red-400 font-bold mb-3">สถานที่พบ</h4>
              <p className="text-gray-300">{selectedMonster.location}</p>
            </div>
          </div>

          {/* Right Side - Stats */}
          <div className="bg-gray-800 p-6 rounded-lg border border-yellow-400">
            <h3 className="text-2xl font-bold text-yellow-400 mb-6">⚔️ สถิติการต่อสู้</h3>
            
            <div className="space-y-4">
              {/* HP */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300 font-semibold">HP (พลังชีวิต)</span>
                  <span className="text-red-400 font-bold">{selectedMonster.hp}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div
                    className="h-3 bg-red-500 rounded-full"
                    style={{ width: `${Math.min((selectedMonster.hp / 1000) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Attack */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300 font-semibold">Attack (การโจมตี)</span>
                  <span className="text-orange-400 font-bold">{selectedMonster.attack}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div
                    className="h-3 bg-orange-500 rounded-full"
                    style={{ width: `${Math.min((selectedMonster.attack / 100) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Defense */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300 font-semibold">Defense (การป้องกัน)</span>
                  <span className="text-blue-400 font-bold">{selectedMonster.defense}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div
                    className="h-3 bg-blue-500 rounded-full"
                    style={{ width: `${Math.min((selectedMonster.defense / 50) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Difficulty Badge */}
            <div className="mt-6 p-3 bg-gradient-to-r from-red-900 to-yellow-900 rounded-lg">
              <p className="text-yellow-300 font-bold text-center">ความยากลำบาก: {selectedMonster.difficulty}</p>
            </div>

            {/* Drops */}
            <div className="mt-6">
              <h4 className="text-green-400 font-bold mb-3">🎁 สิ่งของที่ดร็อป</h4>
              <div className="flex flex-wrap gap-2">
                {selectedMonster.drop.map((item, idx) => (
                  <span key={idx} className="bg-green-900 text-green-300 px-3 py-1 rounded-full text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Boss Monsters Section */}
      <div className="mt-12">
        <h2 className="text-3xl font-bold text-red-500 mb-6">👑 Boss Monsters 👑</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BOSS_MONSTERS.map((boss, idx) => (
            <div key={idx} className="bg-gradient-to-r from-purple-900 to-red-900 p-6 rounded-lg border-2 border-purple-500">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-5xl">{boss.emoji}</div>
                <div>
                  <h3 className="text-2xl font-bold text-yellow-300">{boss.name}</h3>
                  <p className="text-purple-300">Boss Dungeon</p>
                </div>
              </div>
              
              <div className="bg-black bg-opacity-50 p-4 rounded">
                <p className="text-gray-300 mb-2"><strong>สถานที่:</strong> {boss.location}</p>
                <p className="text-gray-300 mb-2"><strong>HP:</strong> <span className="text-red-400 font-bold">{boss.hp}</span></p>
                <p className="text-gray-300"><strong>รางวัล:</strong> <span className="text-yellow-300 font-bold">{boss.reward}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips Section */}
      <div className="mt-12 bg-blue-900 p-6 rounded-lg border border-blue-500">
        <h3 className="text-yellow-400 font-bold mb-3 text-xl">💡 เคล็ดลับการสู้มอนเตอร์</h3>
        <ul className="text-gray-300 space-y-2">
          <li>✓ เริ่มต้นด้วยมอนเตอร์ระดับต่ำ เพื่อได้รับประสบการณ์</li>
          <li>✓ ตรวจสอบ Defense มอนเตอร์เพื่อเลือกอาวุธที่เหมาะสม</li>
          <li>✓ ใช้ Healing Potion เพื่อเพิ่ม HP ขณะสู้</li>
          <li>✓ สร้างกลุ่มเพื่อสู้ Boss Monsters ที่มีพลังมาก</li>
          <li>✓ เก็บสิ่งของที่ดร็อป เพื่อขายหรือสร้างเกราะ</li>
        </ul>
      </div>
    </div>
  );
}