import { useState } from "react";

const RAGNAROK_DATA = [
  {
    id: 1,
    name: 'นักดาบ',
    category: 'Swordsman',
    description: 'ระดับความเป็นพื้นฐานของ Swordsman ที่ใช้ดาบและเกราะสำหรับการรบ',
    image: '🗡️',
    skills: ['Bash', 'Magnum Break', 'Sword Mastery']
  },
  {
    id: 2,
    name: 'พ่อค้า',
    category: 'Merchant',
    description: 'เชี่ยวชาญในการค้าขายและเศรษฐศาสตร์ สามารถจัดการเงินและสินค้า',
    image: '💰',
    skills: ['Vending', 'Discount', 'Mammonite']
  },
  {
    id: 3,
    name: 'นักบวช',
    category: 'Acolyte',
    description: 'ผู้ฝึกพลีชีพสำหรับการฟื้นตัวและการสนับสนุนจิตใจ',
    image: '⛪',
    skills: ['Heal', 'Blessing', 'Resurrection']
  },
  {
    id: 4,
    name: 'นักธนู',
    category: 'Archer',
    description: 'ใช้ธนูและอาวุธระยะไกลเพื่อการรบแบบหนัก',
    image: '🏹',
    skills: ['Arrow Shower', 'Double Strafe', 'Charge Attack']
  },
  {
    id: 5,
    name: 'นักเวท',
    category: 'Mage',
    description: 'ผู้ควบคุมเวทมนตร์เบื้องต้นด้วยไฟและลม',
    image: '🔮',
    skills: ['Fireball', 'Lighting Bolt', 'Cold Bolt']
  },
  {
    id: 6,
    name: 'โจร',
    category: 'Thief',
    description: 'ผู้เชี่ยวชาญการโจมตีเร็วและความนำเร็จที่ว่องไว',
    image: '🗡️',
    skills: ['Double Attack', 'Steal', 'Hiding']
  }
];

const MAPS = [
  { id: 1, name: 'Prontera', description: 'เมืองหลวงและจุดเริ่มต้นของเกม', danger: 'Low' },
  { id: 2, name: 'Payon', description: 'หมู่บ้านผู้พลัดถิ่นในป่าลึก', danger: 'Medium' },
  { id: 3, name: 'Geffen', description: 'เมืองแห่งเวทมนตร์และความลึกลับ', danger: 'Medium' },
  { id: 4, name: 'Morroc', description: 'ทะเลทรายแห่งความตาย', danger: 'High' },
  { id: 5, name: 'Amatsu', description: 'เมืองญี่ปุ่นโบราณที่เต็มไปด้วยเหล่าผีปีศาจ', danger: 'High' },
  { id: 6, name: 'Einbroch', description: 'เมืองของเทพของพลังอย่างสมบูรณ์', danger: 'Very High' }
];

export default function Home() {
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedMap, setSelectedMap] = useState(null);

  return (
    <div className="w-full max-w-5xl p-8 mx-auto bg-gray-900 min-h-screen text-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-red-500 mb-2">⚔️ Ragnarok Online ⚔️</h1>
        <p className="text-gray-400">เกมส์มหากาพย์แห่งการต่อสู้และการผจญภัย</p>
      </div>

      {/* Main Introduction */}
      <div className="bg-gray-800 p-6 rounded-lg mb-8 border border-red-600">
        <h2 className="text-2xl font-bold text-yellow-400 mb-4">เกี่ยวกับ Ragnarok Online</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Ragnarok Online เป็นเกม MMORPG ที่พัฒนาโดย Gravity ซึ่งปล่อยออกมาครั้งแรกในปี 2002 
          เกมนี้ได้รับความนิยมสูงสุดในเอเชีย โดยเฉพาะในประเทศเกาหลี ญี่ปุ่น ไทย เวียดนาม และฟิลิปปินส์
        </p>
        <p className="text-gray-300 leading-relaxed">
          ผู้เล่นเข้าสู่โลกแห่งมิดการ์ด (Midgard) ที่เต็มไปด้วยสัตว์ประหลาด ภารกิจอื่นๆ และหมู่บ้านที่สามารถสำรวจได้
          ปลายทางสูงสุดของเกมเกี่ยวข้องกับศัตรูที่ถูกเรียกว่า Ragnarok
        </p>
      </div>

      {/* Class Selection */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-yellow-400 mb-6">🎭 เลือกระดับของคุณ</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {RAGNAROK_DATA.map(job => (
            <button
              key={job.id}
              onClick={() => setSelectedClass(job)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedClass?.id === job.id
                  ? 'border-yellow-400 bg-yellow-900'
                  : 'border-gray-700 bg-gray-800 hover:border-red-500'
              }`}
            >
              <div className="text-3xl mb-2">{job.image}</div>
              <div className="font-bold text-sm">{job.name}</div>
              <div className="text-xs text-gray-400">{job.category}</div>
            </button>
          ))}
        </div>

        {selectedClass && (
          <div className="mt-8 bg-gray-800 p-6 rounded-lg border border-yellow-400">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-yellow-400">{selectedClass.image} {selectedClass.name}</h3>
                <p className="text-gray-400">({selectedClass.category})</p>
              </div>
              <button
                onClick={() => setSelectedClass(null)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>

            <p className="text-gray-300 mb-6">{selectedClass.description}</p>

            <div className="mb-6">
              <h4 className="text-lg font-bold text-red-400 mb-3">🛡️ ทักษะหลัก</h4>
              <ul className="grid grid-cols-2 gap-2">
                {selectedClass.skills.map((skill, idx) => (
                  <li key={idx} className="text-gray-300 flex items-center">
                    <span className="text-red-500 mr-2">★</span>{skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Maps Section */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-yellow-400 mb-6">🗺️ แผนที่และสถานที่</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MAPS.map(map => (
            <div
              key={map.id}
              onClick={() => setSelectedMap(map)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedMap?.id === map.id
                  ? 'border-yellow-400 bg-yellow-900'
                  : 'border-gray-700 bg-gray-800 hover:border-red-500'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-lg text-yellow-300">{map.name}</h4>
                  <p className="text-gray-400 text-sm">{map.description}</p>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  map.danger === 'Low' ? 'bg-green-900 text-green-300' :
                  map.danger === 'Medium' ? 'bg-yellow-900 text-yellow-300' :
                  map.danger === 'High' ? 'bg-red-900 text-red-300' :
                  'bg-purple-900 text-purple-300'
                }`}>
                  {map.danger}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Game Features */}
      <div className="bg-gray-800 p-6 rounded-lg border border-red-600">
        <h2 className="text-2xl font-bold text-yellow-400 mb-6">✨ คุณสมบัติเด่นของเกม</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold text-red-400 mb-2">⚔️ ระบบการต่อสู้</h4>
            <p className="text-gray-300 text-sm">ระบบการต่อสู้แบบเรียลไทม์ที่ได้รับอิทธิพลจากการปล่อยออกมาครั้งแรกของเกม</p>
          </div>
          <div>
            <h4 className="font-bold text-red-400 mb-2">👥 ระบบกลุ่ม</h4>
            <p className="text-gray-300 text-sm">ร่วมมือกับผู้เล่นคนอื่นเพื่อชนะ Boss ที่มีความยากลำบากสูง</p>
          </div>
          <div>
            <h4 className="font-bold text-red-400 mb-2">💎 ระบบการอัพเกรด</h4>
            <p className="text-gray-300 text-sm">ปรับปรุงอาวุธและเกราะของคุณด้วยการตีสนิมเพื่อเพิ่มพลังอย่างมากมาย</p>
          </div>
          <div>
            <h4 className="font-bold text-red-400 mb-2">🏰 ระบบ Guild</h4>
            <p className="text-gray-300 text-sm">สร้างสมาชิกเพื่อปกป้องปราสาท (Castle) และมีศึกสงครามชนิดต่างๆ</p>
          </div>
        </div>
      </div>
    </div>
  );
}