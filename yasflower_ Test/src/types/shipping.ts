import type {
  DeliveryTimeSlot,
  FreightPaymentMode,
  ShippingMethodId,
  ShippingScope,
} from "@/config/business";
import type { Toman } from "./common";

export interface Province {
  id: string;
  name: string;
}

export interface City {
  id: string;
  provinceId: string;
  name: string;
  isLocalBase?: boolean;
  /** Optional Pishtaz Post tariff group override ID. */
  postTariffGroupId?: string;
  /** Optional city-specific Pishtaz Post fee override in Toman. */
  postFeeOverrideToman?: Toman;
  active: boolean;
}

export interface CityPostTariffGroup {
  id: string;
  name: string;
  feeToman: Toman;
  cityIds: string[];
}

export interface ShippingMethodSettings {
  id: ShippingMethodId;
  scope: ShippingScope;
  labelFa: string;
  estimateFa: string;
  freightPayment: FreightPaymentMode;
  defaultFeeToman: Toman | null;
  enabled: boolean;
  badgeFa?: string;
  disclaimerFa?: string;
}

export interface ShippingSettings {
  bukanCourierFeeToman: Toman;
  pishtazDefaultFeeToman: Toman;
  postTariffGroups: CityPostTariffGroup[];
  cityPostFeeOverrides: Record<string, Toman>;
  methods: Record<ShippingMethodId, ShippingMethodSettings>;
  minLeadTimeHours: number;
  timeSlots: DeliveryTimeSlot[];
  pickupAddressFa: string;
  pickupInstructionsFa: string;
}

export interface ResolvedShippingOption {
  methodId: ShippingMethodId;
  labelFa: string;
  estimateFa: string;
  freightPayment: FreightPaymentMode;
  /** `null` strictly for post-paid Tipax COD (never added to online payment). */
  feeToman: Toman | null;
  badgeFa?: string;
  disclaimerFa?: string;
  supportsTimeSlot: boolean;
}
