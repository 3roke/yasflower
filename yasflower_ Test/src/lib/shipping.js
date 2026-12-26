"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isBukanCity = isBukanCity;
exports.resolvePishtazFee = resolvePishtazFee;
exports.getAvailableShippingOptions = getAvailableShippingOptions;
exports.getOnlineShippingFee = getOnlineShippingFee;
exports.getAvailableDeliveryTimeSlots = getAvailableDeliveryTimeSlots;
const business_1 = require("@/config/business");
const digits_1 = require("./digits");
/** Destination-city check (always normalized). */
function isBukanCity(cityName) {
    return ((0, digits_1.normalizePersianText)(cityName) ===
        (0, digits_1.normalizePersianText)(business_1.businessConfig.delivery.localCity));
}
/**
 * Resolves the Pishtaz Post tariff for a non-Bukan destination city:
 * 1) explicit city override map in settings
 * 2) tariff group matching city ID
 * 3) city object override (if passed)
 * 4) global `pishtazDefaultFeeToman` (`120_000` default)
 */
function resolvePishtazFee(cityName, settings, cities = []) {
    const normalizedTarget = (0, digits_1.normalizePersianText)(cityName);
    const city = cities.find((c) => (0, digits_1.normalizePersianText)(c.name) === normalizedTarget);
    if (city) {
        const mapOverride = settings.cityPostFeeOverrides[city.id];
        if (typeof mapOverride === "number") {
            return mapOverride;
        }
        const group = settings.postTariffGroups.find((g) => g.cityIds.includes(city.id));
        if (group) {
            return group.feeToman;
        }
        if (typeof city.postFeeOverrideToman === "number") {
            return city.postFeeOverrideToman;
        }
    }
    return settings.pishtazDefaultFeeToman;
}
/**
 * Destination-city-driven shipping resolver:
 * - Bukan -> ONLY enabled `bukan_only` options (`in_store_pickup` free + `bukan_courier` prepaid).
 * - Outside Bukan -> ONLY enabled `outside_bukan` options (`pishtaz_post` prepaid + `tipax_cod` post-paid).
 */
function getAvailableShippingOptions(cityName, settings, cities = []) {
    const trimmed = cityName.trim();
    if (!trimmed) {
        return [];
    }
    if (isBukanCity(trimmed)) {
        const options = [];
        const pickup = settings.methods.in_store_pickup;
        if (pickup.enabled) {
            options.push({
                methodId: pickup.id,
                labelFa: pickup.labelFa,
                estimateFa: pickup.estimateFa,
                freightPayment: pickup.freightPayment,
                feeToman: 0,
                supportsTimeSlot: business_1.businessConfig.delivery.timeSlotsApplyToBukanPickup,
            });
        }
        const courier = settings.methods.bukan_courier;
        if (courier.enabled) {
            options.push({
                methodId: courier.id,
                labelFa: courier.labelFa,
                estimateFa: courier.estimateFa,
                freightPayment: courier.freightPayment,
                feeToman: settings.bukanCourierFeeToman,
                supportsTimeSlot: true,
            });
        }
        return options;
    }
    const options = [];
    const pishtaz = settings.methods.pishtaz_post;
    if (pishtaz.enabled) {
        options.push({
            methodId: pishtaz.id,
            labelFa: pishtaz.labelFa,
            estimateFa: pishtaz.estimateFa,
            freightPayment: pishtaz.freightPayment,
            feeToman: resolvePishtazFee(trimmed, settings, cities),
            supportsTimeSlot: false,
        });
    }
    const tipax = settings.methods.tipax_cod;
    if (tipax.enabled) {
        options.push({
            methodId: tipax.id,
            labelFa: tipax.labelFa,
            estimateFa: tipax.estimateFa,
            freightPayment: tipax.freightPayment,
            feeToman: null, // Strictly post-paid COD — never computed or charged online
            badgeFa: tipax.badgeFa,
            disclaimerFa: tipax.disclaimerFa,
            supportsTimeSlot: false,
        });
    }
    return options;
}
/**
 * Exact shipping amount charged in the online payable total.
 * Returns `0` for BOTH free in-store pickup AND post-paid Tipax COD.
 */
function getOnlineShippingFee(option) {
    if (!option)
        return 0;
    if (option.freightPayment === "free" || option.freightPayment === "post_paid_cod") {
        return 0;
    }
    return option.feeToman ?? 0;
}
/**
 * Returns the 4 configurable delivery time slots for a target date,
 * disabling same-day slots that violate `minLeadTimeHours` (3h default).
 */
function getAvailableDeliveryTimeSlots(targetDate, now, settings) {
    const isSameDay = targetDate.getFullYear() === now.getFullYear() &&
        targetDate.getMonth() === now.getMonth() &&
        targetDate.getDate() === now.getDate();
    const isPastDay = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate()).getTime() <
        new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const minAllowedHour = now.getHours() + now.getMinutes() / 60 + settings.minLeadTimeHours;
    return settings.timeSlots
        .filter((slot) => slot.enabled)
        .slice(0, business_1.businessConfig.delivery.scheduling.maxSlotsPerDay)
        .map((slot) => {
        if (isPastDay) {
            return {
                ...slot,
                available: false,
                unavailableReasonFa: "این تاریخ گذشته است",
            };
        }
        if (isSameDay && slot.endHour <= minAllowedHour) {
            return {
                ...slot,
                available: false,
                unavailableReasonFa: "زمان آماده‌سازی کافی نیست",
            };
        }
        return { ...slot, available: true };
    });
}
