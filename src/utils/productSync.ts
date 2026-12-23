import {
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { ProductAddon, ProductItem, ProductPlan } from '../types';

export function makeProductSlug(raw: string): string {
  const s = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return s || `app-${Date.now()}`;
}

export function makeLocalId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Merges default built-in catalog items with real-time Firestore override docs.
 * Any product edited/saved by Admin in Firestore immediately overrides the built-in entry,
 * and any brand-new Firestore product appears live in the catalog.
 */
export function mergeCatalogProducts(
  defaultProducts: ProductItem[],
  cloudProducts: ProductItem[]
): {
  allMerged: ProductItem[];
  publicMerged: ProductItem[];
  cloudIdSet: Set<string>;
} {
  const cloudByKey = new Map<string, ProductItem>();
  const cloudIdSet = new Set<string>();

  for (const cp of cloudProducts) {
    cloudByKey.set(cp.id, cp);
    cloudByKey.set(cp.slug, cp);
    cloudIdSet.add(cp.id);
  }

  const usedCloudIds = new Set<string>();
  const merged: ProductItem[] = [];

  defaultProducts.forEach((def, idx) => {
    const defIdKey = makeProductSlug(def.id || def.slug || def.name);
    const defSlugKey = makeProductSlug(def.slug || def.name);
    const override = cloudByKey.get(defIdKey) ?? cloudByKey.get(defSlugKey);

    if (override) {
      usedCloudIds.add(override.id);
      merged.push({
        ...override,
        sortOrder: override.sortOrder ?? idx + 1,
        active: override.active !== false,
      });
    } else {
      merged.push({
        ...def,
        id: defIdKey,
        slug: defSlugKey,
        sortOrder: idx + 1,
        active: true,
      });
    }
  });

  // Append newly added Firestore products that weren't in defaultProducts
  for (const cp of cloudProducts) {
    if (!usedCloudIds.has(cp.id)) {
      merged.push({
        ...cp,
        sortOrder: cp.sortOrder ?? 999,
        active: cp.active !== false,
      });
    }
  }

  merged.sort(
    (a, b) =>
      (a.sortOrder ?? 999) - (b.sortOrder ?? 999) ||
      a.name.localeCompare(b.name)
  );

  return {
    allMerged: merged,
    publicMerged: merged.filter((p) => p.active !== false),
    cloudIdSet,
  };
}

export function sanitizeProductPayload(input: {
  slug: string;
  name: string;
  categoryId: string;
  brandColor: string;
  textColor?: string;
  initials: string;
  simpleIconKey?: string;
  plans: ProductPlan[];
  addons?: ProductAddon[];
  notes?: string[];
  sortOrder?: number;
  active?: boolean;
}) {
  const cleanName = input.name.trim().slice(0, 60);
  const cleanSlug = makeProductSlug(input.slug || cleanName);
  const validCategories = [
    'education',
    'streaming',
    'streaming2',
    'editing',
    'music',
    'shortdrama',
    'other',
  ];
  const categoryId = validCategories.includes(input.categoryId)
    ? input.categoryId
    : 'other';

  const cleanPlans = input.plans
    .map((pl) => ({
      id: pl.id || makeLocalId('plan'),
      name: (pl.name.trim() || 'Paket').slice(0, 60),
      options: pl.options
        .filter((o) => o.duration.trim().length > 0)
        .slice(0, 20)
        .map((o) => ({
          id: o.id || makeLocalId('opt'),
          duration: o.duration.trim().slice(0, 40),
          price: Math.max(0, Math.round(Number(o.price) || 0)),
          ...(o.note?.trim() ? { note: o.note.trim().slice(0, 80) } : {}),
        })),
    }))
    .filter((pl) => pl.options.length > 0)
    .slice(0, 12);

  const cleanAddons = (input.addons ?? [])
    .filter((a) => a.name.trim().length > 0)
    .slice(0, 10)
    .map((a) => ({
      id: a.id || makeLocalId('addon'),
      name: a.name.trim().slice(0, 50),
      price: Math.max(0, Math.round(Number(a.price) || 0)),
      ...(a.note?.trim() ? { note: a.note.trim().slice(0, 80) } : {}),
    }));

  const cleanNotes = (input.notes ?? [])
    .map((n) => n.trim())
    .filter(Boolean)
    .slice(0, 10)
    .map((n) => n.slice(0, 200));

  return {
    slug: cleanSlug,
    name: cleanName,
    categoryId,
    brandColor: (input.brandColor?.trim() || '#7C3AED').slice(0, 20),
    textColor: (input.textColor?.trim() || '').slice(0, 20),
    initials: (input.initials?.trim() || cleanName.slice(0, 2).toUpperCase()).slice(0, 4),
    simpleIconKey: (input.simpleIconKey?.trim() || '').slice(0, 40),
    plans: cleanPlans,
    addons: cleanAddons,
    notes: cleanNotes,
    sortOrder: Math.max(0, Math.min(999, Math.round(Number(input.sortOrder) || 1))),
    active: input.active !== false,
  };
}

/**
 * Permanently saves a product edit (or new product) to Firestore.
 * Automatically picks updateDoc if doc already exists in cloud, otherwise setDoc with createdAt.
 */
export async function saveProductRealtime(params: {
  docId?: string;
  existsInCloud: boolean;
  data: Parameters<typeof sanitizeProductPayload>[0];
}): Promise<string> {
  const payload = sanitizeProductPayload(params.data);
  if (!payload.name) {
    throw new Error('Nama aplikasi wajib diisi.');
  }
  if (payload.plans.length === 0) {
    throw new Error('Minimal harus ada 1 tipe paket dengan 1 durasi harga.');
  }

  const targetId = makeProductSlug(params.docId || payload.slug);
  const ref = doc(db, 'products', targetId);

  if (params.existsInCloud) {
    await updateDoc(ref, {
      ...payload,
      updatedAt: serverTimestamp(),
    });
  } else {
    await setDoc(ref, {
      ...payload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  return targetId;
}
