"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.channelOf = channelOf;
const SOURCE = [
    [/^(facebook|fb|meta|messenger)$/, 'FACEBOOK'],
    [/^(instagram|ig)$/, 'INSTAGRAM'],
    [/^(youtube|yt)$/, 'YOUTUBE'],
    [/^(tiktok|tt)$/, 'TIKTOK'],
    [/^(linkedin|li)$/, 'LINKEDIN'],
    [/^(email|newsletter|mail)$/, 'EMAIL'],
];
const REFERRER = [
    [/(^|\.)(google|bing|duckduckgo|yahoo|yandex|baidu)\./, 'ORGANIC_SEARCH'],
    [/(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$/, 'FACEBOOK'],
    [/(^|\.)instagram\.com$/, 'INSTAGRAM'],
    [/(^|\.)(youtube\.com|youtu\.be)$/, 'YOUTUBE'],
    [/(^|\.)tiktok\.com$/, 'TIKTOK'],
    [/(^|\.)(linkedin\.com|lnkd\.in)$/, 'LINKEDIN'],
];
function channelOf(t, ownHost) {
    const source = t.utmSource?.trim().toLowerCase();
    const medium = t.utmMedium?.trim().toLowerCase() ?? '';
    if (t.gclid || (source === 'google' && /^(cpc|ppc|paid|ads?)$/.test(medium)))
        return 'GOOGLE_ADS';
    if (source) {
        if (source === 'google' || source === 'bing')
            return 'ORGANIC_SEARCH';
        return SOURCE.find(([re]) => re.test(source))?.[1] ?? 'OTHER';
    }
    if (t.fbclid)
        return 'FACEBOOK';
    if (t.ttclid)
        return 'TIKTOK';
    let host = '';
    try {
        host = t.referrer ? new URL(t.referrer).hostname.toLowerCase() : '';
    }
    catch {
        return 'DIRECT';
    }
    if (!host || host === ownHost)
        return 'DIRECT';
    return REFERRER.find(([re]) => re.test(host))?.[1] ?? 'REFERRAL';
}
//# sourceMappingURL=channel.js.map