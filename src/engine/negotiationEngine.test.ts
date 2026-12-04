import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALL_ITEMS, ITEMS_BY_ID } from '../data/items';
import {
  applyCustomOffer,
  applyDialogueChoice,
  applyDynamicAction,
  createInitialSession,
  runInspectionOnSession,
} from './negotiationEngine';
import { buildDynamicChoices } from './proceduralEngine';
import { formatPrice, uahToCurrency, currencyToUah } from '../utils/currency';
import type { OutcomeType } from '../types/game';

describe('Marketplace v2 catalog integrity', () => {
  it('contains 89 unique items including cars, apartments, genuine & scammer lots with real photos', () => {
    expect(ALL_ITEMS.length).toBeGreaterThanOrEqual(89);
    const ids = new Set(ALL_ITEMS.map((i) => i.id));
    expect(ids.size).toBe(ALL_ITEMS.length);

    const cars = ALL_ITEMS.filter((i) => i.category === 'cars');
    const flats = ALL_ITEMS.filter((i) => i.category === 'real_estate');
    expect(cars.length).toBe(23);
    expect(flats.length).toBe(8);

    for (const item of ALL_ITEMS) {
      expect(item.title.uk.trim().length).toBeGreaterThan(3);
      expect(item.title.en.trim().length).toBeGreaterThan(3);
      expect(item.description.uk.trim().length).toBeGreaterThan(15);
      expect(item.description.en.trim().length).toBeGreaterThan(15);
      expect(item.minPriceUah).toBeGreaterThan(0);
      expect(item.minPriceUah).toBeLessThanOrEqual(item.stealPriceUah);
      expect(item.stealPriceUah).toBeLessThan(item.priceUah);

      const imgPath = path.resolve(
        process.cwd(),
        'public',
        item.image.replace(/^\.?\//, '')
      );
      expect(fs.existsSync(imgPath), `Missing photo for ${item.id}: ${imgPath}`).toBe(true);
    }
  });

  it('has valid dialogue graphs across all 65 items', () => {
    const outcomesFound = new Set<OutcomeType>();

    for (const item of ALL_ITEMS) {
      expect(item.dialogue[item.startNodeId], `Missing start node for ${item.id}`).toBeDefined();

      for (const node of Object.values(item.dialogue)) {
        expect(node.sellerMessage.uk.trim().length).toBeGreaterThan(2);
        expect(node.sellerMessage.en.trim().length).toBeGreaterThan(2);

        if (node.outcome) {
          outcomesFound.add(node.outcome.type);
        }

        for (const choice of node.choices ?? []) {
          expect(
            item.dialogue[choice.nextNodeId],
            `Broken link ${item.id}:${node.id} -> ${choice.nextNodeId}`
          ).toBeDefined();
        }
      }
    }

    expect(outcomesFound.size).toBeGreaterThanOrEqual(6);
  });
});

describe('Procedural multi-stage engine, inspections & Career mode', () => {
  it('supports multi-turn car negotiation with VIN inspection and career commission', () => {
    const lanos = ITEMS_BY_ID['daewoo-lanos'];
    let session = createInitialSession(lanos);
    expect(session.status).toBe('active');
    expect(session.stage).toBe(1);

    // Stage 1 opening choice transitions to 'open'
    const firstChoice = lanos.dialogue[lanos.startNodeId].choices![0];
    const r1 = applyDialogueChoice(lanos, session, firstChoice, 'career');
    session = { ...r1.updatedSession, messages: [...r1.updatedSession.messages, ...r1.sellerReplies] };
    expect(session.stage).toBe(2);

    // Run VIN inspection mini-game
    session = runInspectionOnSession(lanos, session);
    expect(session.inspectionDone).toBe(true);
    expect(session.revealedFinding).toBeDefined();

    // Dynamic choices should include confronting the VIN finding
    const dynChoices = buildDynamicChoices(lanos, session);
    const confront = dynChoices.find((c) => c.kind === 'confront_finding');
    expect(confront).toBeDefined();

    const r2 = applyDynamicAction(
      lanos,
      session,
      { kind: 'confront_finding', playerMessage: confront!.playerMessage },
      'career'
    );
    session = { ...r2.updatedSession, messages: [...r2.updatedSession.messages, ...r2.sellerReplies] };
    expect(session.currentPriceUah).toBeLessThan(lanos.priceUah);

    // Close deal & verify Career commission is awarded
    const r3 = applyDynamicAction(
      lanos,
      session,
      { kind: 'accept', playerMessage: { uk: 'Беру!', en: 'Deal!' } },
      'career'
    );
    expect(r3.updatedSession.status).toBe('finished');
    expect(r3.updatedSession.outcome?.commissionEarnedUah).toBeGreaterThan(0);
  });

  it('handles custom offers and UAH/EUR formatting', () => {
    const iphone = ITEMS_BY_ID['iphone-13'];
    const session = createInitialSession(iphone);

    const lowballRes = applyCustomOffer(iphone, session, 1500, 'UAH', 'free');
    expect(lowballRes.updatedSession.status).toBe('finished');
    expect(lowballRes.updatedSession.outcome?.type).toBe('blocked');

    expect(formatPrice(4500, 'UAH')).toBe('4 500 ₴');
    expect(formatPrice(4500, 'EUR')).toBe('€100');
    expect(uahToCurrency(4500, 'EUR')).toBe(100);
    expect(currencyToUah(100, 'EUR')).toBe(4500);
  });
});
