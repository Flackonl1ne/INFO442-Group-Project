const rankTierNumbers = {
    "Iron 1": 3, "Iron 2": 4, "Iron 3": 5,
    "Bronze 1": 6, "Bronze 2": 7, "Bronze 3": 8,
    "Silver 1": 9, "Silver 2": 10, "Silver 3": 11,
    "Gold 1": 12, "Gold 2": 13, "Gold 3": 14,
    "Platinum 1": 15, "Platinum 2": 16, "Platinum 3": 17,
    "Diamond 1": 18, "Diamond 2": 19, "Diamond 3": 20,
    "Ascendant 1": 21, "Ascendant 2": 22, "Ascendant 3": 23,
    "Immortal 1": 24, "Immortal 2": 25, "Immortal 3": 26,
    "Radiant": 27
};

const customRankIcons = {
    "Ascendant 1": "https://listium-res.cloudinary.com/image/upload/w_1200,h_1200,c_limit,q_auto,f_auto/bjktp4lz3exjifrcmbz6.webp",
    "Immortal 3": "img/immortal3.png",
    "Radiant": "img/raidant.png"
};

function getRankIcon(rankName) {
    if (customRankIcons[rankName]) {
        return customRankIcons[rankName];
    }
    
    const tier = rankTierNumbers[rankName];
    if (!tier) {
        return "https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiers/3.png";
    }
    return `https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiers/${tier}.png`;
}

function getRankIconHTML(rankName, size = 32) {
    const iconUrl = getRankIcon(rankName);
    return `<img src="${iconUrl}" alt="${rankName}" class="rank-icon" style="width: ${size}px; height: ${size}px; vertical-align: middle; margin-right: 8px; object-fit: contain;">`;
}
