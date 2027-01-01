import { describe, expect, it } from 'vitest';

import { canSwitchContact, contactFor, defaultWay, formWay, previewSteps } from './sign-in-steps.util';

const ALL = { email: true, link: true, phone: true };

describe('sign-in preview steps', () => {
    it('opens the door on the list of ways, and goes through the way that was picked', () => {
        const ways = ['face', 'code', 'link'] as const;

        expect(previewSteps(true, [...ways], 'code')).toEqual(['first', 'contact', 'code', 'open']);
        expect(previewSteps(true, [...ways], 'link')).toEqual(['first', 'contact', 'sent', 'open']);
        expect(previewSteps(true, [...ways], 'face')).toEqual(['first', 'contact', 'face', 'turnLeft', 'turnRight', 'open']);
        expect(previewSteps(true, ['passkey', 'code'], 'passkey')).toEqual(['first', 'passkey', 'open']);
    });

    it('opens the door on the question when a code or a link is the only way in', () => {
        expect(previewSteps(true, ['code'], 'code')[0]).toBe('contact');
        expect(previewSteps(true, ['link'], 'link')[0]).toBe('contact');
        expect(previewSteps(true, ['face'], 'face')[0]).toBe('first');
    });

    it('always opens the form on the form', () => {
        expect(previewSteps(false, ['code'], 'code')).toEqual(['first', 'code']);
        expect(previewSteps(false, ['passkey'], 'passkey')).toEqual(['first']);
        expect(previewSteps(false, [], null)).toEqual(['first']);
    });

    it('follows the first way of the door, and the main button of the form', () => {
        expect(defaultWay(true, ['face', 'code'])).toBe('face');
        expect(defaultWay(false, ['face', 'passkey', 'code'])).toBe('code');
        expect(defaultWay(false, [])).toBeNull();
    });

    it('asks for a contact the project can use', () => {
        expect(contactFor('code', 'phone', ALL)).toBe('phone');
        expect(contactFor('link', 'phone', ALL)).toBe('email');
        expect(contactFor('code', 'email', { email: false, link: true, phone: true })).toBe('phone');
        expect(contactFor('face', 'email', { email: false, link: true, phone: true })).toBe('email');
        expect(contactFor('face', 'email', { email: false, link: false, phone: false })).toBe('email');
        expect(canSwitchContact('code', { email: true, link: false, phone: false })).toBe(false);
    });

    it('sends from the form what the open tab can send', () => {
        expect(formWay('code', 'email', ALL)).toBe('code');
        expect(formWay('link', 'email', ALL)).toBe('link');
        expect(formWay('link', 'phone', ALL)).toBe('code');
        expect(formWay('code', 'email', { email: false, link: true, phone: true })).toBe('link');
        expect(formWay('code', 'email', { email: false, link: false, phone: true })).toBe('code');
        expect(formWay('face', 'phone', ALL)).toBe('face');
    });
});
