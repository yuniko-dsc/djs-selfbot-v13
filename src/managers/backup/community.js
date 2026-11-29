'use strict';

/** Catégorie temporaire pendant load Communauté (supprimée à la fin). */
const TEMP_COMMUNITY_CATEGORY_NAME = '︲djs-backup-community-hold';

/**
 * @param {object} backupData
 * @returns {boolean}
 */
function isCommunityEnabled(backupData) {
  return Boolean(backupData?.community?.enabled);
}

/**
 * @param {object} channelData
 * @returns {boolean}
 */
function isCommunityChannelData(channelData) {
  return !!(
    channelData?.rulesChannel ||
    channelData?.publicUpdatesChannel ||
    channelData?.safetyAlertsChannel
  );
}

/**
 * @param {object | undefined} channels
 * @returns {object[]}
 */
function flattenChannelData(channels) {
  const out = [];
  if (!channels) return out;
  for (const ch of channels.others ?? []) {
    if (ch?.name) out.push(ch);
  }
  for (const cat of channels.categories ?? []) {
    for (const child of cat.children ?? []) {
      if (child?.name) out.push(child);
    }
  }
  return out;
}

/**
 * @param {object} backupData
 * @returns {object[]}
 */
function collectCommunityChannelData(backupData) {
  if (!isCommunityEnabled(backupData)) return [];
  return flattenChannelData(backupData.channels).filter(isCommunityChannelData);
}

/**
 * @param {object} backupData
 * @returns {Set<string>}
 */
function getCommunityReservedNames(backupData) {
  const names = new Set();
  for (const ch of collectCommunityChannelData(backupData)) {
    names.add(ch.name);
  }
  return names;
}

module.exports = {
  TEMP_COMMUNITY_CATEGORY_NAME,
  isCommunityEnabled,
  isCommunityChannelData,
  collectCommunityChannelData,
  getCommunityReservedNames,
  flattenChannelData,
};