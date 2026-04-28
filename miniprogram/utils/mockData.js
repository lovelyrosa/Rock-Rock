// 模拟数据（开发阶段使用）

// 区域列表
const areas = {
  data: [
    {
      id: 'baihe',
      name: '白河',
      nameEn: 'Baihe',
      location: {
        province: '北京',
        city: '怀柔区'
      },
      cragCount: 40,
      coverImage: '/images/areas/baihe.jpg',
      color: '#F26634'
    },
    {
      id: 'changping',
      name: '昌平',
      nameEn: 'Changping',
      location: {
        province: '北京',
        city: '昌平区'
      },
      cragCount: 8,
      coverImage: '/images/areas/changping.jpg',
      color: '#4A90E2'
    },
    {
      id: 'huairou',
      name: '怀柔',
      nameEn: 'Huairou',
      location: {
        province: '北京',
        city: '怀柔区'
      },
      cragCount: 12,
      coverImage: '/images/areas/huairou.jpg',
      color: '#7ED321'
    },
    {
      id: 'mentougou',
      name: '门头沟',
      nameEn: 'Mentougou',
      location: {
        province: '北京',
        city: '门头沟区'
      },
      cragCount: 6,
      coverImage: '/images/areas/mentougou.jpg',
      color: '#F5A623'
    }
  ]
};

// 岩场数据
const crags = {
  // 白河区域的岩场
  baihe: [
    {
      id: 'tianmen-mountain',
      areaId: 'baihe',
      name: '天门山',
      nameEn: 'Tianmen Mountain',
      description: '白河最受欢迎的岩场之一，拥有众多经典路线',
      location: {
        address: '北京市怀柔区白河峡谷',
        latitude: 40.6589,
        longitude: 116.8236
      },
      images: ['/images/crags/tianmen-1.jpg'],
      routeCount: 156,
      difficulty: { min: '5.7', max: '5.13' },
      types: ['sport', 'trad'],
      hasSectors: true,
      sectorCount: 4,
      offline: false,
      checkInCount: 234,
      rating: 4.5
    },
    {
      id: 'jinglinggu',
      areaId: 'baihe',
      name: '精灵谷',
      nameEn: 'Jinglinggu',
      description: '适合初学者的岩场，路线难度适中',
      location: {
        address: '北京市怀柔区白河峡谷',
        latitude: 40.6589,
        longitude: 116.8236
      },
      images: ['/images/crags/jinglinggu-1.jpg'],
      routeCount: 89,
      difficulty: { min: '5.6', max: '5.11' },
      types: ['sport'],
      hasSectors: false,
      offline: false,
      checkInCount: 167,
      rating: 4.3
    },
    {
      id: 'secret-garden',
      areaId: 'baihe',
      name: '秘密花园',
      nameEn: 'Secret Garden',
      description: '隐秘的岩场，风景优美',
      location: {
        address: '北京市怀柔区白河峡谷',
        latitude: 40.6589,
        longitude: 116.8236
      },
      images: ['/images/crags/secret-garden-1.jpg'],
      routeCount: 72,
      difficulty: { min: '5.8', max: '5.12' },
      types: ['sport'],
      hasSectors: false,
      offline: false,
      checkInCount: 98,
      rating: 4.6
    },
    {
      id: 'qianshao',
      areaId: 'baihe',
      name: '前哨',
      nameEn: 'Frontier Outpost',
      routeCount: 45,
      difficulty: { min: '5.7', max: '5.11' },
      types: ['sport'],
      hasSectors: false,
      offline: false
    },
    {
      id: 'gebi',
      areaId: 'baihe',
      name: '鸽壁',
      nameEn: 'Pigeon Crag',
      routeCount: 67,
      difficulty: { min: '5.8', max: '5.12' },
      types: ['sport', 'trad'],
      hasSectors: false,
      offline: false
    },
    {
      id: 'laoguai',
      areaId: 'baihe',
      name: '老怪',
      nameEn: 'Demon Crag',
      routeCount: 134,
      difficulty: { min: '5.6', max: '5.13' },
      types: ['sport'],
      hasSectors: false,
      offline: false
    },
    {
      id: 'cool-day',
      areaId: 'baihe',
      name: 'Cool Day',
      nameEn: 'Cool Day',
      routeCount: 38,
      difficulty: { min: '5.7', max: '5.11' },
      types: ['sport'],
      hasSectors: false,
      offline: false
    },
    {
      id: 'nb-canyon',
      areaId: 'baihe',
      name: 'NB峡谷',
      nameEn: 'New B Gorge',
      routeCount: 92,
      difficulty: { min: '5.8', max: '5.12' },
      types: ['sport'],
      hasSectors: false,
      offline: false
    }
  ]
};

// 场地数据（天门山的场地）
const sectors = {
  'tianmen-mountain': [
    {
      id: 'tianmen-stone-field',
      cragId: 'tianmen-mountain',
      name: '石头场',
      nameEn: 'Stone Field',
      description: '天门山最大的场地，包含众多经典路线',
      routeCount: 45,
      difficulty: { min: '5.8', max: '5.13' },
      types: ['sport'],
      order: 1
    },
    {
      id: 'tianmen-zone-a',
      cragId: 'tianmen-mountain',
      name: 'A区',
      nameEn: 'Zone A',
      description: '适合初学者的区域',
      routeCount: 28,
      difficulty: { min: '5.7', max: '5.10' },
      types: ['sport'],
      order: 2
    },
    {
      id: 'tianmen-zone-b',
      cragId: 'tianmen-mountain',
      name: 'B区',
      nameEn: 'Zone B',
      description: '进阶路线区域',
      routeCount: 52,
      difficulty: { min: '5.9', max: '5.12' },
      types: ['sport'],
      order: 3
    },
    {
      id: 'tianmen-boulder',
      cragId: 'tianmen-mountain',
      name: '抱石区',
      nameEn: 'Boulder Zone',
      description: '抱石专区',
      routeCount: 31,
      difficulty: { min: 'V2', max: 'V8' },
      types: ['boulder'],
      order: 4
    }
  ]
};

// 路线数据
const routes = {
  // 天门山-石头场的路线
  'tianmen-stone-field': [
    {
      id: 'rainbow-wall',
      cragId: 'tianmen-mountain',
      sectorId: 'tianmen-stone-field',
      name: '彩虹墙',
      nameEn: 'Rainbow Wall',
      difficulty: { grade: '5.11a', gradeSystem: 'YDS' },
      type: 'sport',
      length: 25,
      pitches: 1
    },
    {
      id: 'dragon-spine',
      cragId: 'tianmen-mountain',
      sectorId: 'tianmen-stone-field',
      name: '龙脊',
      nameEn: 'Dragon Spine',
      difficulty: { grade: '5.10c', gradeSystem: 'YDS' },
      type: 'sport',
      length: 30,
      pitches: 1
    },
    {
      id: 'morning-sun',
      cragId: 'tianmen-mountain',
      sectorId: 'tianmen-stone-field',
      name: '晨曦',
      nameEn: 'Morning Sun',
      difficulty: { grade: '5.9', gradeSystem: 'YDS' },
      type: 'sport',
      length: 20,
      pitches: 1
    },
    {
      id: 'sunset-ridge',
      cragId: 'tianmen-mountain',
      sectorId: 'tianmen-stone-field',
      name: '夕阳岭',
      nameEn: 'Sunset Ridge',
      difficulty: { grade: '5.12a', gradeSystem: 'YDS' },
      type: 'sport',
      length: 35,
      pitches: 1
    }
  ],
  // 精灵谷的路线（无场地分区）
  'jinglinggu': [
    {
      id: 'jinglinggu-route-1',
      cragId: 'jinglinggu',
      name: '初心',
      nameEn: 'Beginner\'s Mind',
      difficulty: { grade: '5.7', gradeSystem: 'YDS' },
      type: 'sport',
      length: 18,
      pitches: 1
    },
    {
      id: 'jinglinggu-route-2',
      cragId: 'jinglinggu',
      name: '进阶',
      nameEn: 'Progress',
      difficulty: { grade: '5.9', gradeSystem: 'YDS' },
      type: 'sport',
      length: 22,
      pitches: 1
    },
    {
      id: 'jinglinggu-route-3',
      cragId: 'jinglinggu',
      name: '挑战',
      nameEn: 'Challenge',
      difficulty: { grade: '5.10a', gradeSystem: 'YDS' },
      type: 'sport',
      length: 28,
      pitches: 1
    }
  ]
};

// 导出函数
export default {
  areas,

  getCragsByArea(areaId) {
    return {
      data: crags[areaId] || []
    };
  },

  getCrag(cragId) {
    // 在所有区域中查找岩场
    for (let areaId in crags) {
      const crag = crags[areaId].find(c => c.id === cragId);
      if (crag) {
        return { data: crag };
      }
    }
    return { data: null };
  },

  getSectors(cragId) {
    return {
      data: sectors[cragId] || []
    };
  },

  getRoutesBySector(sectorId) {
    return {
      data: routes[sectorId] || []
    };
  },

  getRoutesByCrag(cragId) {
    return {
      data: routes[cragId] || []
    };
  }
};
