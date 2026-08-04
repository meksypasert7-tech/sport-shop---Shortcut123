import type { ShippingCarrierId } from './laosAddress';

export type ShippingBranch = {
  id: string;
  name: string;
  carrier: ShippingCarrierId;
  /** Province code when known; null = show for all provinces of this carrier */
  provinceId: string | null;
};

export const SHIPPING_BRANCHES: ShippingBranch[] = [
  {
    "id": "hal-1",
    "name": "ສາຂາ ໂພນທັນ (HAL Phonthan)",
    "carrier": "hal",
    "provinceId": "VT"
  },
  {
    "id": "hal-2",
    "name": "ສາຂາ ດອນເດັງ (HAL Dondeng)",
    "carrier": "hal",
    "provinceId": "VT"
  },
  {
    "id": "hal-3",
    "name": "ສາຂາ ດົງປະລານ (HAL Dongpalan)",
    "carrier": "hal",
    "provinceId": "VT"
  },
  {
    "id": "hal-4",
    "name": "ສາຂາ ຫຼັກ (HAL Express Vientiane)",
    "carrier": "hal",
    "provinceId": "VT"
  },
  {
    "id": "hal-5",
    "name": "ສາຂາ ຫຼວງພະບາງ",
    "carrier": "hal",
    "provinceId": "LP"
  },
  {
    "id": "hal-6",
    "name": "ສາຂາ ສະຫວັນນະເຂດ",
    "carrier": "hal",
    "provinceId": "SV"
  },
  {
    "id": "hal-7",
    "name": "ສາຂາ ປາກເຊ",
    "carrier": "hal",
    "provinceId": "CH"
  },
  {
    "id": "hal-8",
    "name": "ສາຂາ ວັງວຽງ",
    "carrier": "hal",
    "provinceId": "VI"
  },
  {
    "id": "anousith-1",
    "name": "ສາຂາ ຕະຫຼາດໜອງໜ່ຽງ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-2",
    "name": "ສາຂາ 4ແຍກຕະຫຼາດເມືອງນ້ອຍ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-3",
    "name": "Anousith Family 001",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-4",
    "name": "ສາຂາ ນາມອນ(ເມືອງ ວັງວຽງ)",
    "carrier": "anousith",
    "provinceId": "VI"
  },
  {
    "id": "anousith-5",
    "name": "ສາຂາ ບ້ານນ້ຳແງ້ນ(ເມືອງ ຫຼວງນ້ຳທາ)",
    "carrier": "anousith",
    "provinceId": "LM"
  },
  {
    "id": "anousith-6",
    "name": "ສາຂາ ສົມບູນ(ເມືອງ ຊານໄຊ)",
    "carrier": "anousith",
    "provinceId": "AT"
  },
  {
    "id": "anousith-7",
    "name": "ສາຂາ ວົງວິໄລເຊໂປນ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-8",
    "name": "ສາຂາ ໜ້າໂຮງຮຽນ ມສ ຜາເມືອງ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-9",
    "name": "ສາຂາ ບ້ານ ພູຄຳ(ເມືອງ ໄຊທານີ)",
    "carrier": "anousith",
    "provinceId": "VT"
  },
  {
    "id": "anousith-10",
    "name": "ສາຂາ ໂຊກນ້ອຍ(ຂ້າງສະໜາມກ໋ອບ)",
    "carrier": "anousith",
    "provinceId": "VT"
  },
  {
    "id": "anousith-11",
    "name": "ສາຂາ ນາພະນັງ(ເມືອງ ບົວລະພາ)",
    "carrier": "anousith",
    "provinceId": "AT"
  },
  {
    "id": "anousith-12",
    "name": "ອານຸສິດສາຂາ ສູນຫຼວງພະບາງ",
    "carrier": "anousith",
    "provinceId": "LP"
  },
  {
    "id": "anousith-13",
    "name": "ສາຂາ ໄຊສົມບູນ ( ຫຼວງນໍ້າທາ )",
    "carrier": "anousith",
    "provinceId": "LM"
  },
  {
    "id": "anousith-14",
    "name": "ສາຂາ ຕ້ານເຈືອນ ( ຫ້ວຍຊາຍໃຕ້ )",
    "carrier": "anousith",
    "provinceId": "LM"
  },
  {
    "id": "anousith-15",
    "name": "ສາຂາ ໂພນໂຮມ1(ເມືອງບຸນເໜືອ)",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-16",
    "name": "ສາຂາ ໂພນສະອາດໃຕ້1(ໂພນຄຳ)",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-17",
    "name": "ສາຂາ ນາເລົ່າ1( ອຸດົມໄຊ )",
    "carrier": "anousith",
    "provinceId": "OU"
  },
  {
    "id": "anousith-18",
    "name": "ສາຂາ ພັນໄຊ1( ຊໍາເໜືອ )",
    "carrier": "anousith",
    "provinceId": "HO"
  },
  {
    "id": "anousith-19",
    "name": "ສາຂາ ແສນສາລີ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-20",
    "name": "ສາຂາ ນ້ຳງາ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-21",
    "name": "ສາຂາ ນາຊຽງດີ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-22",
    "name": "ສາຂາ ໂພນທອງ(ນໍ້າຍຸງ)",
    "carrier": "anousith",
    "provinceId": "CH"
  },
  {
    "id": "anousith-23",
    "name": "ສາຂາ ສົບຮາວ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-24",
    "name": "ສາຂາ ນໍ້າລີ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-25",
    "name": "ສາຂາ ມິດສໍາພັນ1( ເມືອງສະໜາມໄຊ )",
    "carrier": "anousith",
    "provinceId": "SV"
  },
  {
    "id": "anousith-26",
    "name": "ສາຂາ ລີເຈືອງ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-27",
    "name": "ສາຂາ ໜອງໄຮໂຄກ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-28",
    "name": "ສາຂາ ຫຼັກ2",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-29",
    "name": "ສາຂາ ບ້ານໂພນ(ລະມາມ)",
    "carrier": "anousith",
    "provinceId": "XE"
  },
  {
    "id": "anousith-30",
    "name": "ສາຂາ ຫົວແຊຫຼັກ8ໃຕ້",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-31",
    "name": "ສາຂາ ສີ່ແຍກຫ້ວຍແພັກ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-32",
    "name": "ສາຂາ ບ້ານກາງຫຼັກ5",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-33",
    "name": "ສາຂາ ໂນນສະຫວັນ(ເມືອງໂພນທອງ)",
    "carrier": "anousith",
    "provinceId": "CH"
  },
  {
    "id": "anousith-34",
    "name": "ສາຂາ ໂພນງາມ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-35",
    "name": "ສາຂາ ເລົ່າງາມ",
    "carrier": "anousith",
    "provinceId": null
  },
  {
    "id": "anousith-36",
    "name": "ສາຂາ ດອນຕະຫຼາດ",
    "carrier": "anousith",
    "provinceId": "VT"
  }
];

export function getBranches(carrier: ShippingCarrierId, provinceId?: string): ShippingBranch[] {
  const forCarrier = SHIPPING_BRANCHES.filter((b) => b.carrier === carrier);
  if (!provinceId) return forCarrier;

  const matched = forCarrier.filter(
    (b) => b.provinceId == null || b.provinceId === provinceId,
  );

  // If none map to this province, still offer all carrier branches
  return matched.length > 0 ? matched : forCarrier;
}

export function getBranchById(id: string): ShippingBranch | undefined {
  return SHIPPING_BRANCHES.find((b) => b.id === id);
}
