
// =================================
// Personal Introduction
// Created by Farshid Hosseini
// =================================

const person = {
    name: "Farshid Hosseini",
    username: "MfarshidH",
    field: "Computer Engineering Student",

    interests: [
        "Programming",
        "Web Development",
        "Artificial Intelligence"
    ],

    socialMedia: {
        GitHub: "https://github.com/MfarshidH",
        Instagram: "https://www.instagram.com/m_farshid_h",
        Telegram: "https://t.me/M_farshid_H",
        X: "https://x.com/M_farshid_H"
    }
};

// Display introduction
console.log("================================");
console.log("       PERSONAL INTRODUCTION");
console.log("================================");

console.log(`Name: ${person.name}`);
console.log(`Username: ${person.username}`);
console.log(`Field: ${person.field}`);

// Display interests
console.log("\nMy Interests:");

person.interests.forEach((interest, index) => {
    console.log(`${index + 1}. ${interest}`);
});

// Display social media links
console.log("\nSocial Media:");

for (const [platform, link] of Object.entries(person.socialMedia)) {
    console.log(`${platform}: ${link}`);
}

// End message
console.log("\n================================");
console.log("     Thanks for Visiting!");
console.log("================================");
