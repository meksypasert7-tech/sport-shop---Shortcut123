/** Lao provinces & districts for shipping address (HAL / Anousith style) */
export type LaoPlace = { id: string; name: string };

export const LAO_PROVINCES: LaoPlace[] = [
  {
    "id": "VT",
    "name": "ນະຄອນຫຼວງວຽງຈັນ"
  },
  {
    "id": "PH",
    "name": "ແຂວງຜົ້ງສາລີ"
  },
  {
    "id": "LM",
    "name": "ແຂວງຫຼວງນ້ຳທາ"
  },
  {
    "id": "OU",
    "name": "ແຂວງອຸດົມໄຊ"
  },
  {
    "id": "BK",
    "name": "ແຂວງບໍ່ແກ້ວ"
  },
  {
    "id": "LP",
    "name": "ແຂວງຫຼວງພະບາງ"
  },
  {
    "id": "HO",
    "name": "ແຂວງຫົວພັນ"
  },
  {
    "id": "XA",
    "name": "ແຂວງໄຊຍະບູລີ"
  },
  {
    "id": "XI",
    "name": "ແຂວງຊຽງຂວາງ"
  },
  {
    "id": "VI",
    "name": "ແຂວງວຽງຈັນ"
  },
  {
    "id": "BL",
    "name": "ແຂວງບໍລິຄຳໄຊ"
  },
  {
    "id": "KH",
    "name": "ແຂວງຄຳມ່ວນ"
  },
  {
    "id": "SV",
    "name": "ແຂວງສະຫວັນນະເຂດ"
  },
  {
    "id": "SL",
    "name": "ແຂວງສາລະວັນ"
  },
  {
    "id": "XE",
    "name": "ແຂວງເຊກອງ"
  },
  {
    "id": "CH",
    "name": "ແຂວງຈຳປາສັກ"
  },
  {
    "id": "AT",
    "name": "ແຂວງອັດຕະປື"
  },
  {
    "id": "XN",
    "name": "ແຂວງໄຊສົມບູນ"
  }
];

export const LAO_DISTRICTS_BY_PROVINCE: Record<string, LaoPlace[]> = {
  "AT": [
    {
      "id": "AT-02",
      "name": "ສະໜາມໄຊ"
    },
    {
      "id": "AT-03",
      "name": "ຊານໄຊ"
    },
    {
      "id": "AT-04",
      "name": "ໄຊເສດຖາ"
    },
    {
      "id": "AT-01",
      "name": "ພູວົງ"
    }
  ],
  "BK": [
    {
      "id": "BK-05",
      "name": "ຕົ້ນເຜິ້ງ"
    },
    {
      "id": "BK-03",
      "name": "ປາກທາ"
    },
    {
      "id": "BK-04",
      "name": "ຜາອຸດົມ"
    },
    {
      "id": "BK-02",
      "name": "ເມິງ"
    },
    {
      "id": "BK-01",
      "name": "ຫ້ວຍຊາຍ"
    }
  ],
  "BL": [
    {
      "id": "BL-02",
      "name": "ຄຳເກີດ"
    },
    {
      "id": "BL-07",
      "name": "ໄຊຈຳພອນ"
    },
    {
      "id": "BL-05",
      "name": "ທ່າພະບາດ"
    },
    {
      "id": "BL-01",
      "name": "ບໍລິຄັນ"
    },
    {
      "id": "BL-03",
      "name": "ປາກກະດິງ"
    },
    {
      "id": "BL-04",
      "name": "ປາກຊັນ"
    },
    {
      "id": "BL-06",
      "name": "ວຽງທອງ"
    }
  ],
  "CH": [
    {
      "id": "CH-03",
      "name": "ໂຂງ"
    },
    {
      "id": "CH-02",
      "name": "ຈຳປາສັກ"
    },
    {
      "id": "CH-09",
      "name": "ສາມັກຄີໄຊ"
    },
    {
      "id": "CH-11",
      "name": "ສຸຂຸມາ"
    },
    {
      "id": "CH-10",
      "name": "ຊະນະສົມບູນ"
    },
    {
      "id": "CH-01",
      "name": "ບາຈຽງຈະເລີນສຸກ"
    },
    {
      "id": "CH-07",
      "name": "ປະທຸມພອນ"
    },
    {
      "id": "CH-06",
      "name": "ປາກຊ່ອງ"
    },
    {
      "id": "CH-05",
      "name": "ປາກເຊ"
    },
    {
      "id": "CH-08",
      "name": "ໂພນທອງ"
    },
    {
      "id": "CH-04",
      "name": "ມູນລະປະໂມກ"
    }
  ],
  "HO": [
    {
      "id": "HO-03",
      "name": "ກວັນ"
    },
    {
      "id": "HO-04",
      "name": "ສົບເບົາ"
    },
    {
      "id": "HO-09",
      "name": "ຊ່ອນ"
    },
    {
      "id": "HO-07",
      "name": "ຊຳໃຕ້"
    },
    {
      "id": "HO-06",
      "name": "ຊຳເໜືອ"
    },
    {
      "id": "HO-08",
      "name": "ຊຽງຄໍ້"
    },
    {
      "id": "HO-05",
      "name": "ວຽງໄຊ"
    },
    {
      "id": "HO-01",
      "name": "ແອດ"
    },
    {
      "id": "HO-02",
      "name": "ຮ້ຽມ"
    }
  ],
  "KH": [
    {
      "id": "KH-03",
      "name": "ຄຼນຄຳ"
    },
    {
      "id": "KH-09",
      "name": "ເຊບັ້ງໄຟ"
    },
    {
      "id": "KH-08",
      "name": "ໄຊບົວທອງ"
    },
    {
      "id": "KH-06",
      "name": "ຍົມມະລາດ"
    },
    {
      "id": "KH-07",
      "name": "ທ່າແຂກ"
    },
    {
      "id": "KH-05",
      "name": "ນາກາຍ"
    },
    {
      "id": "KH-01",
      "name": "ບົວລະພາ"
    },
    {
      "id": "KH-04",
      "name": "ມະຫາໄຊ"
    },
    {
      "id": "KH-02",
      "name": "ຫີນບູນ"
    }
  ],
  "LM": [
    {
      "id": "LM-04",
      "name": "ສິງ"
    },
    {
      "id": "LM-02",
      "name": "ນາແລ"
    },
    {
      "id": "LM-03",
      "name": "ນ້ຳທາ"
    },
    {
      "id": "LM-01",
      "name": "ລອງ"
    },
    {
      "id": "LM-05",
      "name": "ວຽງພູຄາ"
    }
  ],
  "LP": [
    {
      "id": "LP-05",
      "name": "ງອຍ"
    },
    {
      "id": "LP-01",
      "name": "ຈອມເພັດ"
    },
    {
      "id": "LP-11",
      "name": "ຊຽງເງີນ"
    },
    {
      "id": "LP-04",
      "name": "ນານ"
    },
    {
      "id": "LP-03",
      "name": "ນ້ຳບາກ"
    },
    {
      "id": "LP-06",
      "name": "ປາກແຊງ"
    },
    {
      "id": "LP-07",
      "name": "ປາກອູ"
    },
    {
      "id": "LP-09",
      "name": "ໂພນໄຊ"
    },
    {
      "id": "LP-08",
      "name": "ໂພນທອງ"
    },
    {
      "id": "LP-10",
      "name": "ວຽງຄຳ"
    },
    {
      "id": "LP-02",
      "name": "ຫຼວງພະບາງ"
    }
  ],
  "OU": [
    {
      "id": "OU-05",
      "name": "ງາ"
    },
    {
      "id": "OU-07",
      "name": "ໄຊ"
    },
    {
      "id": "OU-04",
      "name": "ນາໝໍ້"
    },
    {
      "id": "OU-01",
      "name": "ແບງ"
    },
    {
      "id": "OU-06",
      "name": "ປາກແບງ"
    },
    {
      "id": "OU-03",
      "name": "ຫຼາ"
    },
    {
      "id": "OU-02",
      "name": "ຮຸນ"
    }
  ],
  "PH": [
    {
      "id": "PH-03",
      "name": "ຂວາ"
    },
    {
      "id": "PH-07",
      "name": "ສຳພັນ"
    },
    {
      "id": "PH-05",
      "name": "ຍອດອູ"
    },
    {
      "id": "PH-02",
      "name": "ບຸນໃຕ້"
    },
    {
      "id": "PH-01",
      "name": "ບຸນເໜືອ"
    },
    {
      "id": "PH-06",
      "name": "ຜົ້ງສາລີ"
    },
    {
      "id": "PH-04",
      "name": "ໃໝ່"
    }
  ],
  "SL": [
    {
      "id": "SL-01",
      "name": "ໂຄງເຊໂດນ"
    },
    {
      "id": "SL-04",
      "name": "ສະໝ້ວຍ"
    },
    {
      "id": "SL-05",
      "name": "ສາລະວັນ"
    },
    {
      "id": "SL-06",
      "name": "ຕະໂອ່ຍ"
    },
    {
      "id": "SL-07",
      "name": "ຕຸ້ມລານ"
    },
    {
      "id": "SL-02",
      "name": "ລະຄອນເພງ"
    },
    {
      "id": "SL-03",
      "name": "ເລົ່າງາມ"
    },
    {
      "id": "SL-08",
      "name": "ວາປີ"
    }
  ],
  "SV": [
    {
      "id": "SV-04",
      "name": "ໄກສອນພົມວິຫານ"
    },
    {
      "id": "SV-03",
      "name": "ຈຳພອນ"
    },
    {
      "id": "SV-11",
      "name": "ສອງຄອນ"
    },
    {
      "id": "SV-16",
      "name": "ຊົນບູລີ"
    },
    {
      "id": "SV-10",
      "name": "ເຊໂປນ"
    },
    {
      "id": "SV-14",
      "name": "ໄຊບູລີ"
    },
    {
      "id": "SV-15",
      "name": "ໄຊພູທອງ"
    },
    {
      "id": "SV-12",
      "name": "ທາພັງທອງ"
    },
    {
      "id": "SV-08",
      "name": "ພະລານໄຊ"
    },
    {
      "id": "SV-09",
      "name": "ພິນ"
    },
    {
      "id": "SV-13",
      "name": "ວິລະບູລີ"
    },
    {
      "id": "SV-05",
      "name": "ໜອງ"
    },
    {
      "id": "SV-06",
      "name": "ໝອງບົກ"
    },
    {
      "id": "SV-02",
      "name": "ອາດສະພອນ"
    },
    {
      "id": "SV-01",
      "name": "ອາດສະພັງທອງ"
    },
    {
      "id": "SV-07",
      "name": "ອຸທຸມພອນ"
    }
  ],
  "VI": [
    {
      "id": "VI-03",
      "name": "ກາສີ"
    },
    {
      "id": "VI-04",
      "name": "ແກ້ວອຸດົມ"
    },
    {
      "id": "VI-11",
      "name": "ຊະນະຄາມ"
    },
    {
      "id": "VI-08",
      "name": "ທຸລະຄົມ"
    },
    {
      "id": "VI-07",
      "name": "ໂພນໂຮງ"
    },
    {
      "id": "VI-01",
      "name": "ເຟືອງ"
    },
    {
      "id": "VI-05",
      "name": "ແມດ"
    },
    {
      "id": "VI-09",
      "name": "ວັງວຽງ"
    },
    {
      "id": "VI-10",
      "name": "ວຽງຄຳ"
    },
    {
      "id": "VI-06",
      "name": "ໜື່ນ"
    },
    {
      "id": "VI-02",
      "name": "ຫີນເຫີບ"
    }
  ],
  "VT": [
    {
      "id": "VT-01",
      "name": "ຈັນທະບູລີ"
    },
    {
      "id": "VT-05",
      "name": "ສັງທອງ"
    },
    {
      "id": "VT-06",
      "name": "ສີໂຄດຕະບອງ"
    },
    {
      "id": "VT-07",
      "name": "ສີສັດຕະນາກ"
    },
    {
      "id": "VT-08",
      "name": "ໄຊເສດຖາ"
    },
    {
      "id": "VT-09",
      "name": "ໄຊທະນີ"
    },
    {
      "id": "VT-04",
      "name": "ນາຊາຍທອງ"
    },
    {
      "id": "VT-03",
      "name": "ປາກງື່ມ"
    },
    {
      "id": "VT-02",
      "name": "ຫາດຊາຍຟອງ"
    }
  ],
  "XA": [
    {
      "id": "XA-03",
      "name": "ແກ່ນທ້າວ"
    },
    {
      "id": "XA-04",
      "name": "ຄອບ"
    },
    {
      "id": "XA-05",
      "name": "ເງີນ"
    },
    {
      "id": "XA-11",
      "name": "ຊຽງຮ່ອນ"
    },
    {
      "id": "XA-10",
      "name": "ໄຊສະຖານ"
    },
    {
      "id": "XA-09",
      "name": "ໄຊຍະບູລີ"
    },
    {
      "id": "XA-08",
      "name": "ທົ່ງມີໄຊ"
    },
    {
      "id": "XA-01",
      "name": "ບໍ່ແຕນ"
    },
    {
      "id": "XA-06",
      "name": "ປາກລາຍ"
    },
    {
      "id": "XA-07",
      "name": "ພຽງ"
    },
    {
      "id": "XA-02",
      "name": "ຫົງສາ"
    }
  ],
  "XE": [
    {
      "id": "XE-02",
      "name": "ກະເລິມ"
    },
    {
      "id": "XE-01",
      "name": "ດັກຈຶງ"
    },
    {
      "id": "XE-04",
      "name": "ທ່າແຕງ"
    },
    {
      "id": "XE-03",
      "name": "ລະມາມ"
    }
  ],
  "XI": [
    {
      "id": "XI-02",
      "name": "ຄຳ"
    },
    {
      "id": "XI-03",
      "name": "ຄູນ"
    },
    {
      "id": "XI-06",
      "name": "ແປກ"
    },
    {
      "id": "XI-07",
      "name": "ຜາໄຊ"
    },
    {
      "id": "XI-08",
      "name": "ພູກູດ"
    },
    {
      "id": "XI-09",
      "name": "ພູຄູນ"
    },
    {
      "id": "XI-04",
      "name": "ໜອກໄມ"
    },
    {
      "id": "XI-05",
      "name": "ໜອງແຣດ"
    },
    {
      "id": "XI-01",
      "name": "ຫົວເມືອງ"
    }
  ],
  "XN": [
    {
      "id": "XN-05",
      "name": "ທາໂທມ"
    },
    {
      "id": "XN-03",
      "name": "ລ້ອງແຈ້ງ"
    },
    {
      "id": "XN-04",
      "name": "ລ້ອງຊານ"
    },
    {
      "id": "XN-01",
      "name": "ອະນຸວົງ"
    },
    {
      "id": "XN-02",
      "name": "ຮົ່ມ"
    }
  ]
};

export function getDistrictsByProvince(provinceId: string): LaoPlace[] {
  return LAO_DISTRICTS_BY_PROVINCE[provinceId] ?? [];
}

export const SHIPPING_CARRIERS = [
  {
    id: 'hal',
    name: 'HAL Express',
    nameLo: 'ຮຸ່ງອາລຸນ ຂົນສົ່ງດ່ວນ',
    url: 'https://halexpress.la/',
  },
  {
    id: 'anousith',
    name: 'Anousith Express',
    nameLo: 'ອານຸສິດ ເອັກສເປຼດ',
    url: 'https://app.anousith.express/login',
  },
] as const;

export type ShippingCarrierId = (typeof SHIPPING_CARRIERS)[number]['id'];
