"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  getAvailabilityState,
  getEffectiveFlowerStemPrice,
  isColorAvailable,
} from "@/lib/availability";
import { toPersianDigits } from "@/lib/digits";
import type {
  CartStandardItem,
  CartState,
  CustomBouquetFlowerLine,
  CustomBouquetGroup,
  FlowerColorVariant,
  FlowerStemProduct,
  GreetingCardProduct,
  PlushToyProduct,
  ReadyBouquetProduct,
} from "@/types";

export type StandardStoreProduct =
  | ReadyBouquetProduct
  | PlushToyProduct
  | GreetingCardProduct;

export interface AddStandardItemResult {
  added: boolean;
  quantity: number;
  capped: boolean;
}

export interface AddFlowerResult {
  added: boolean;
  quantity: number;
}

interface YasflowerStoreState {
  cart: CartState;
  activeCustomBouquetId: string | null;
  wishlist: string[];

  // Transient UI state (excluded from persistence)
  miniCartOpen: boolean;
  searchOpen: boolean;
  mobileMenuOpen: boolean;

  addStandardItem: (
    product: StandardStoreProduct,
    qty?: number,
  ) => AddStandardItemResult;
  updateStandardItemQty: (cartItemId: string, nextQty: number) => void;
  removeStandardItem: (cartItemId: string) => void;

  addFlowerToActiveBouquet: (
    flower: FlowerStemProduct,
    color: FlowerColorVariant,
    qty?: number,
  ) => AddFlowerResult;
  updateCustomFlowerQty: (
    groupId: string,
    flowerId: string,
    colorId: string,
    nextQty: number,
  ) => void;
  removeCustomFlower: (
    groupId: string,
    flowerId: string,
    colorId: string,
  ) => void;
  removeCustomBouquet: (groupId: string) => void;

  toggleWishlist: (productId: string) => boolean;
  clearCart: () => void;

  setMiniCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  closeAllOverlays: () => void;
}

const EMPTY_CART: CartState = {
  items: [],
  customBouquets: [],
  couponCode: null,
};

function createBouquetGroupLabel(index: number): string {
  return `دسته‌گل اختصاصی ${toPersianDigits(index)}`;
}

function nextGroupIndex(groups: CustomBouquetGroup[]): number {
  let max = groups.length;
  for (const g of groups) {
    const match = /^bouquet-(\d+)$/.exec(g.id);
    if (match?.[1]) {
      const num = Number(match[1]);
      if (num > max) max = num;
    }
  }
  return max + 1;
}

export const useCartStore = create<YasflowerStoreState>()(
  persist(
    (set, get) => ({
      cart: EMPTY_CART,
      activeCustomBouquetId: null,
      wishlist: [],

      miniCartOpen: false,
      searchOpen: false,
      mobileMenuOpen: false,

      addStandardItem(product, qty = 1) {
        const availability = getAvailabilityState(product);
        if (!availability.orderable || availability.maxSelectableQuantity <= 0) {
          return { added: false, quantity: 0, capped: false };
        }

        const state = get();
        const maxQty = availability.maxSelectableQuantity;
        const safeDelta = Math.max(1, Math.floor(qty));
        const nowIso = new Date().toISOString();
        const existing = state.cart.items.find((i) => i.productId === product.id);

        if (existing) {
          const desired = existing.quantity + safeDelta;
          const nextQty = Math.min(maxQty, desired);
          const capped = desired > maxQty;
          const updatedItems: CartStandardItem[] = state.cart.items.map((item) =>
            item.productId === product.id
              ? {
                  ...item,
                  quantity: nextQty,
                  lastSeenUnitPrice: product.price,
                }
              : item,
          );
          set({ cart: { ...state.cart, items: updatedItems } });
          return { added: nextQty > existing.quantity, quantity: nextQty, capped };
        }

        const initialQty = Math.min(maxQty, safeDelta);
        const newItem: CartStandardItem = {
          id: `item-${product.id}`,
          productId: product.id,
          productType: product.type,
          quantity: initialQty,
          lastSeenUnitPrice: product.price,
          addedAt: nowIso,
        };
        set({
          cart: {
            ...state.cart,
            items: [...state.cart.items, newItem],
          },
        });
        return {
          added: true,
          quantity: initialQty,
          capped: safeDelta > maxQty,
        };
      },

      updateStandardItemQty(cartItemId, nextQty) {
        const state = get();
        if (nextQty <= 0) {
          set({
            cart: {
              ...state.cart,
              items: state.cart.items.filter((i) => i.id !== cartItemId),
            },
          });
          return;
        }
        set({
          cart: {
            ...state.cart,
            items: state.cart.items.map((item) =>
              item.id === cartItemId
                ? { ...item, quantity: Math.floor(nextQty) }
                : item,
            ),
          },
        });
      },

      removeStandardItem(cartItemId) {
        const state = get();
        set({
          cart: {
            ...state.cart,
            items: state.cart.items.filter((i) => i.id !== cartItemId),
          },
        });
      },

      addFlowerToActiveBouquet(flower, color, qty) {
        if (!isColorAvailable(color)) {
          return { added: false, quantity: 0 };
        }

        const maxQty = Math.min(flower.maxQuantity, color.stock);
        if (maxQty <= 0) {
          return { added: false, quantity: 0 };
        }

        const state = get();
        const unitPrice = getEffectiveFlowerStemPrice(flower, color);
        const nowIso = new Date().toISOString();
        const targetGroupId =
          state.activeCustomBouquetId &&
          state.cart.customBouquets.some((g) => g.id === state.activeCustomBouquetId)
            ? state.activeCustomBouquetId
            : state.cart.customBouquets[0]?.id ?? null;

        // Always default quick-add to strictly 1 stem per click; clamp explicit qty to [1, maxQty]
        const targetQty =
          qty !== undefined
            ? Math.min(maxQty, Math.max(1, Math.floor(qty)))
            : Math.min(maxQty, 1);

        if (!targetGroupId) {
          const idx = nextGroupIndex(state.cart.customBouquets);
          const groupId = `bouquet-${idx}`;
          const newLine: CustomBouquetFlowerLine = {
            id: `fl-${flower.id}-${color.id}`,
            flowerId: flower.id,
            colorId: color.id,
            quantity: targetQty,
            lastSeenUnitPrice: unitPrice,
          };
          const newGroup: CustomBouquetGroup = {
            id: groupId,
            label: createBouquetGroupLabel(idx),
            flowers: [newLine],
            wrappingSetId: null,
            lastSeenWrappingPrice: 0,
            createdAt: nowIso,
            updatedAt: nowIso,
          };
          set({
            cart: {
              ...state.cart,
              customBouquets: [...state.cart.customBouquets, newGroup],
            },
            activeCustomBouquetId: groupId,
          });
          return { added: true, quantity: targetQty };
        }

        let resultingQty = targetQty;
        const updatedGroups = state.cart.customBouquets.map((group) => {
          if (group.id !== targetGroupId) return group;
          const existingLine = group.flowers.find(
            (l) => l.flowerId === flower.id && l.colorId === color.id,
          );
          if (existingLine) {
            resultingQty =
              qty !== undefined
                ? Math.min(maxQty, Math.max(1, Math.floor(qty)))
                : Math.min(maxQty, existingLine.quantity + 1);
            return {
              ...group,
              updatedAt: nowIso,
              flowers: group.flowers.map((line) =>
                line.flowerId === flower.id && line.colorId === color.id
                  ? {
                      ...line,
                      quantity: resultingQty,
                      lastSeenUnitPrice: unitPrice,
                    }
                  : line,
              ),
            };
          }

          const newLine: CustomBouquetFlowerLine = {
            id: `fl-${flower.id}-${color.id}`,
            flowerId: flower.id,
            colorId: color.id,
            quantity: targetQty,
            lastSeenUnitPrice: unitPrice,
          };
          return {
            ...group,
            updatedAt: nowIso,
            flowers: [...group.flowers, newLine],
          };
        });

        set({
          cart: { ...state.cart, customBouquets: updatedGroups },
          activeCustomBouquetId: targetGroupId,
        });
        return { added: true, quantity: resultingQty };
      },

      updateCustomFlowerQty(groupId, flowerId, colorId, nextQty) {
        if (nextQty <= 0) {
          get().removeCustomFlower(groupId, flowerId, colorId);
          return;
        }
        const state = get();
        const nowIso = new Date().toISOString();
        set({
          cart: {
            ...state.cart,
            customBouquets: state.cart.customBouquets.map((group) =>
              group.id === groupId
                ? {
                    ...group,
                    updatedAt: nowIso,
                    flowers: group.flowers.map((line) =>
                      line.flowerId === flowerId && line.colorId === colorId
                        ? { ...line, quantity: Math.floor(nextQty) }
                        : line,
                    ),
                  }
                : group,
            ),
          },
        });
      },

      removeCustomFlower(groupId, flowerId, colorId) {
        const state = get();
        const nowIso = new Date().toISOString();
        const updatedGroups = state.cart.customBouquets
          .map((group) =>
            group.id === groupId
              ? {
                  ...group,
                  updatedAt: nowIso,
                  flowers: group.flowers.filter(
                    (line) =>
                      !(line.flowerId === flowerId && line.colorId === colorId),
                  ),
                }
              : group,
          )
          .filter((group) => group.flowers.length > 0);

        const nextActive = updatedGroups.some(
          (g) => g.id === state.activeCustomBouquetId,
        )
          ? state.activeCustomBouquetId
          : updatedGroups[0]?.id ?? null;

        set({
          cart: { ...state.cart, customBouquets: updatedGroups },
          activeCustomBouquetId: nextActive,
        });
      },

      removeCustomBouquet(groupId) {
        const state = get();
        const updatedGroups = state.cart.customBouquets.filter(
          (g) => g.id !== groupId,
        );
        const nextActive =
          state.activeCustomBouquetId === groupId
            ? updatedGroups[0]?.id ?? null
            : state.activeCustomBouquetId;

        set({
          cart: { ...state.cart, customBouquets: updatedGroups },
          activeCustomBouquetId: nextActive,
        });
      },

      toggleWishlist(productId) {
        const state = get();
        const exists = state.wishlist.includes(productId);
        const nextWishlist = exists
          ? state.wishlist.filter((id) => id !== productId)
          : [...state.wishlist, productId];
        set({ wishlist: nextWishlist });
        return !exists;
      },

      clearCart() {
        set({ cart: EMPTY_CART, activeCustomBouquetId: null });
      },

      setMiniCartOpen(open) {
        set({ miniCartOpen: open });
      },

      setSearchOpen(open) {
        set({ searchOpen: open });
      },

      setMobileMenuOpen(open) {
        set({ mobileMenuOpen: open });
      },

      closeAllOverlays() {
        set({
          miniCartOpen: false,
          searchOpen: false,
          mobileMenuOpen: false,
        });
      },
    }),
    {
      name: "yasflower-store-v1",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        activeCustomBouquetId: state.activeCustomBouquetId,
        wishlist: state.wishlist,
      }),
    },
  ),
);

/** Total badge count: sum of standard item quantities + count of non-empty custom bouquet groups. */
export function getCartBadgeCount(cart: CartState): number {
  const standardCount = cart.items.reduce(
    (sum, item) => sum + Math.max(0, item.quantity),
    0,
  );
  const customGroupCount = cart.customBouquets.filter((group) =>
    group.flowers.some((line) => line.quantity > 0),
  ).length;
  return standardCount + customGroupCount;
}

/** Maps `productId -> quantity` for standard cart items. */
export function getStandardCartCounts(cart: CartState): Record<string, number> {
  const map: Record<string, number> = {};
  for (const item of cart.items) {
    if (item.quantity > 0) {
      map[item.productId] = (map[item.productId] ?? 0) + item.quantity;
    }
  }
  return map;
}

/** Maps `colorId -> quantity` for a given flower inside the active custom bouquet group. */
export function getActiveBouquetColorQuantities(
  cart: CartState,
  activeGroupId: string | null,
  flowerId: string,
): Record<string, number> {
  const targetGroup =
    (activeGroupId
      ? cart.customBouquets.find((g) => g.id === activeGroupId)
      : undefined) ?? cart.customBouquets[0];
  if (!targetGroup) return {};

  const map: Record<string, number> = {};
  for (const line of targetGroup.flowers) {
    if (line.flowerId === flowerId && line.quantity > 0) {
      map[line.colorId] = line.quantity;
    }
  }
  return map;
}
