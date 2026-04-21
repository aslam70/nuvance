// import { inorganicChemistry } from "./inorganicChemistry";

// export const subjects = [
//   {
//     id: 1,
//     name: "ভৌত রসায়ন-১",
//     nameEn: "Physical Chemistry-1",
//     code: "212801",
//     year: "BSc Honours 1st Year",
//     totalChapters: 8,
//     chapters: [
//       {
//         id: 1,
//         name: "রসায়নে পদার্থের অবস্থা",
//         nameEn: "State of Matter in Chemistry",
//         priority: "High",
//         examFrequency: 5, // (99%) marked questions count
//         importantTopics: [
//           "প্লাজমা অবস্থা ও তরল স্ফটিক",
//           "অন্তঃআণবিক ও আন্তঃআণবিক বল",
//           "কঠিন পদার্থের শ্রেণিবিভাগ",
//           "কঠিন, তরল ও গ্যাসীয় পদার্থের পার্থক্য",
//         ],
//         hasMath: false,
//         helplineQuestions: [3, 4, 11, 12, 14],
//       },
//       {
//         id: 2,
//         name: "অণুর ধর্মসমূহ",
//         nameEn: "Properties of Molecules",
//         priority: "High",
//         examFrequency: 6,
//         importantTopics: [
//           "শক্তির সমবিভাজন নীতি",
//           "মাইক্রোস্কোপীয় ও ম্যাক্রোস্কোপীয় সিস্টেম",
//           "গতির স্বাতন্ত্র্য মাত্রা (Degree of Freedom)",
//           "ডাইপোল মোমেন্ট ও আণবিক গঠন",
//           "দ্বিপারমাণবিক অণুর স্থিতি ও গতিশক্তি",
//         ],
//         hasMath: true,
//         mathTopics: [
//           "O₂ গ্যাসের গতিশক্তি (৯৯%)",
//           "CO₂ গ্যাসের RMS বেগ ও সম্ভাব্যতম বেগ (৯৯%)",
//           "N₂ গ্যাসের মোট গতিশক্তি",
//           "মিথেন গ্যাসের RMS বেগ (৯৯%)",
//         ],
//         helplineQuestions: [2, 3, 4, 8, 9],
//       },
//       {
//         id: 3,
//         name: "গ্যাসীয় অবস্থা",
//         nameEn: "Gaseous State",
//         priority: "High",
//         examFrequency: 7,
//         importantTopics: [
//           "গ্যাসের গতিতত্ত্বের স্বীকার্য",
//           "বাস্তব গ্যাসের আদর্শ আচরণের শর্ত",
//           "অনুরূপ অবস্থার সূত্র প্রতিপাদন",
//           "আদর্শ গ্যাসের গতীয় সমীকরণ PV = ⅓mnc²",
//           "ভ্যান ডার ওয়ালস ধ্রুবক a ও b এর তাৎপর্য",
//           "সন্ধি তাপমাত্রা Tc = 8a/27Rb",
//         ],
//         hasMath: true,
//         mathTopics: [
//           "CO₂ গ্যাসের r.m.s বেগ",
//           "হাইড্রোজেন গ্যাস দিয়ে বেলুন ভরা",
//         ],
//         helplineQuestions: [2, 3, 8, 9, 15, 17, 18, 24],
//       },
//       {
//         id: 4,
//         name: "তরল ও দ্রবণ",
//         nameEn: "Liquids and Solutions",
//         priority: "High",
//         examFrequency: 6,
//         importantTopics: [
//           "আদর্শ ও অনাদর্শ দ্রবণের পার্থক্য",
//           "তরলের পৃষ্ঠটান ও তাপমাত্রার সম্পর্ক",
//           "কলিগেটিভ ধর্ম",
//           "রাউল্টের সূত্র প্রতিপাদন",
//           "পয়সলির সমীকরণ প্রতিপাদন",
//         ],
//         hasMath: true,
//         mathTopics: [
//           "Na₂CO₃ দ্রবণের নরমালিটি",
//           "গ্লুকোজ দ্রবণের অসমোটিক চাপ (৯৯%)",
//           "ইউরিয়া দ্রবণের অসমোটিক চাপ",
//           "চিনির দ্রবণের ঘনমাত্রা",
//         ],
//         helplineQuestions: [2, 5, 7, 8, 12, 16, 17, 20, 21],
//       },
//       {
//         id: 5,
//         name: "রাসায়নিক সাম্যাবস্থা",
//         nameEn: "Chemical Equilibrium",
//         priority: "High",
//         examFrequency: 5,
//         importantTopics: [
//           "রাসায়নিক সাম্যাবস্থা ও গতিশীলতা",
//           "ভরক্রিয়া সূত্র",
//           "লা-শাতেলিয়ার নীতি ও হেবার পদ্ধতি",
//           "Kp ও Kc এর সম্পর্ক",
//         ],
//         hasMath: true,
//         mathTopics: [
//           "PCl₅ বিয়োজনে Kp নির্ণয় (৯৯%)",
//           "PCl₅ বিয়োজনে Kc নির্ণয় (৯৯%)",
//           "NH₃ বিক্রিয়ায় Kc নির্ণয়",
//         ],
//         helplineQuestions: [4, 6, 7, 9, 13, 15],
//       },
//       {
//         id: 6,
//         name: "pH এবং বাফার",
//         nameEn: "pH and Buffer",
//         priority: "High",
//         examFrequency: 5,
//         importantTopics: [
//           "বাফার দ্রবণের ক্রিয়া কৌশল (অম্লীয় ও ক্ষারীয়)",
//           "হেনডারসন-হ্যাসেলবাখ সমীকরণ প্রতিপাদন",
//           "অসওয়াল্ডের লঘুকরণ সূত্র",
//           "pH স্কেল ০-১৪ কেন",
//         ],
//         hasMath: true,
//         mathTopics: [
//           "CH₃COOH দ্রবণের pH (৯৯%)",
//           "NaOH দ্রবণের pH",
//           "HCl দ্রবণের pH",
//           "H₂SO₄ দ্রবণের pH",
//         ],
//         helplineQuestions: [],
//       },
//       {
//         id: 7,
//         name: "রাসায়নিক শক্তিবিজ্ঞান (তাপগতিবিজ্ঞান)",
//         nameEn: "Chemical Energetics / Thermodynamics",
//         priority: "High",
//         examFrequency: 5,
//         importantTopics: [
//           "Cp - Cv = R প্রমাণ",
//           "জুল-থমসন প্রভাব",
//           "সমতাপীয় সংকোচনে Q, W ও ΔU",
//         ],
//         hasMath: true,
//         mathTopics: ["সমতাপীয় সংকোচনে কৃতকাজ (৯৯%)", "সম্প্রসারণে কৃতকাজ"],
//         helplineQuestions: [],
//       },
//       {
//         id: 8,
//         name: "তাপ-রসায়ন",
//         nameEn: "Thermochemistry",
//         priority: "High",
//         examFrequency: 4,
//         importantTopics: [
//           "হেসের তাপ সমষ্টির নিত্যতা সূত্র",
//           "বর্ন-হেবার চক্র",
//           "গঠন তাপ নির্ণয়",
//         ],
//         hasMath: true,
//         mathTopics: [
//           "বেনজিনের গঠন তাপ",
//           "ইথানয়িক অ্যাসিডের গঠন এনথালপি (৯৯%)",
//         ],
//         helplineQuestions: [],
//       },
//     ],
//   },
//   inorganicChemistry
// ];

// import { physicalChemistry } from "./physicalChemistry";
// import { inorganicChemistry } from "./inorganicChemistry";

// export const subjects = [physicalChemistry, inorganicChemistry];


import { physicalChemistry } from "./physicalChemistry";
import { inorganicChemistry } from "./inorganicChemistry";

import { organicChemistry } from "./organicChemistry";

console.log("physical:", physicalChemistry);
console.log("inorganic:", inorganicChemistry);
console.log("organic:", organicChemistry);

export const subjects = [physicalChemistry, inorganicChemistry,organicChemistry];