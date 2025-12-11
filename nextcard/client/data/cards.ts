export interface CardEligibility {
  bankName: string;
  cardName: string;
  salariedMinAge: number;
  salariedMaxAge: number;
  selfEmployedMinAge: number;
  selfEmployedMaxAge: number;
  salariedMinSalary: number | null;
  selfEmployedMinSalary: number | null;
}

export interface CardCategory {
  bankName: string;
  cardName: string;
  category1: string;
  category2: string | null;
}

export interface CardScore {
  bankName: string;
  cardName: string;
  category1: string;
  baseRewardRate: string;
  joiningFees: number;
  multiplierCategory: string;
  joiningBenefitValue: number;
  spend1L: number;
  spend3L: number;
  spend5L: number;
  spend10L: number;
  spend15L: number;
  spend25L: number;
}

export const SPENDING_CATEGORIES = [
  "Shopping cashback",
  "Fuel",
  "Entry-level Rewards",
  "Super Premium Lifestyle",
  "Food",
  "UPI",
  "Hotel Travel",
  "Travel Railway",
  "Premium Lifestyle",
  "Lifestyle",
  "Travel",
  "Sports",
  "Online",
  "Retail",
  "Rewards",
  "Groceries",
  "Forex",
] as const;

export type SpendingCategory = typeof SPENDING_CATEGORIES[number];

export const CATEGORY_ICONS: Record<string, string> = {
  "Shopping cashback": "shopping-bag",
  "Fuel": "droplet",
  "Entry-level Rewards": "award",
  "Super Premium Lifestyle": "star",
  "Food": "coffee",
  "UPI": "smartphone",
  "Hotel Travel": "home",
  "Travel Railway": "navigation",
  "Premium Lifestyle": "gift",
  "Lifestyle": "heart",
  "Travel": "map",
  "Sports": "activity",
  "Online": "globe",
  "Retail": "shopping-cart",
  "Rewards": "percent",
  "Groceries": "package",
  "Forex": "dollar-sign",
};

export const cardEligibility: CardEligibility[] = [
  { bankName: "HDFC Bank", cardName: "Millenia", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 25000, selfEmployedMinSalary: 50000 },
  { bankName: "HDFC Bank", cardName: "Indian Oil", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 12000, selfEmployedMinSalary: 16500 },
  { bankName: "HDFC Bank", cardName: "Pixel play", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 25000, selfEmployedMinSalary: 50000 },
  { bankName: "HDFC Bank", cardName: "Freedom", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 25000, selfEmployedMinSalary: 30000 },
  { bankName: "HDFC Bank", cardName: "Infinia", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 500000, selfEmployedMinSalary: 500000 },
  { bankName: "HDFC Bank", cardName: "Diners club black", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 250000, selfEmployedMinSalary: 250000 },
  { bankName: "HDFC Bank", cardName: "Moneyback+", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 25000, selfEmployedMinSalary: 30000 },
  { bankName: "HDFC Bank", cardName: "Swiggy", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 25000, selfEmployedMinSalary: 30000 },
  { bankName: "HDFC Bank", cardName: "Tata neu plus", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 25000, selfEmployedMinSalary: 30000 },
  { bankName: "HDFC Bank", cardName: "Tata neu infinity", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 50000, selfEmployedMinSalary: 100000 },
  { bankName: "HDFC Bank", cardName: "Phonepe HDFC Bank Uno", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 25000, selfEmployedMinSalary: 30000 },
  { bankName: "HDFC Bank", cardName: "Marriott bonvoy", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 100000, selfEmployedMinSalary: 125000 },
  { bankName: "HDFC Bank", cardName: "IRCTC", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 25000, selfEmployedMinSalary: 30000 },
  { bankName: "HDFC Bank", cardName: "Diners club privilege", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 50000, selfEmployedMinSalary: 75000 },
  { bankName: "HDFC Bank", cardName: "Shoppers stop", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 25000, selfEmployedMinSalary: 30000 },
  { bankName: "HDFC Bank", cardName: "Shoppers stop black", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 75000, selfEmployedMinSalary: 100000 },
  { bankName: "HDFC Bank", cardName: "Regalia gold", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 150000, selfEmployedMinSalary: 150000 },
  { bankName: "ICICI Bank", cardName: "Coral", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "ICICI Bank", cardName: "Rubyx", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "ICICI Bank", cardName: "Sapphiro", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 75000, selfEmployedMinSalary: 75000 },
  { bankName: "ICICI Bank", cardName: "Emeralde Private (Metal)", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 75000, selfEmployedMinSalary: 75000 },
  { bankName: "ICICI Bank", cardName: "Platinum Chip", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 100000, selfEmployedMinSalary: 100000 },
  { bankName: "ICICI Bank", cardName: "Amazon Pay ICICI", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "ICICI Bank", cardName: "HPCL (Coral/Super Saver)", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "ICICI Bank", cardName: "MakeMyTrip ICICI", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "ICICI Bank", cardName: "Adani One ICICI Platinum", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "ICICI Bank", cardName: "Manchester United (Platinum/Signature)", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 25000, selfEmployedMinSalary: 25000 },
  { bankName: "ICICI Bank", cardName: "Expressions Credit Card", salariedMinAge: 21, salariedMaxAge: 65, selfEmployedMinAge: 21, selfEmployedMaxAge: 65, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Ace Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 35000, selfEmployedMinSalary: 50000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Neo Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 20000, selfEmployedMinSalary: 30000 },
  { bankName: "Axis Bank", cardName: "Axis Bank My Zone Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 25000, selfEmployedMinSalary: 30000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Select Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Privilege Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Magnus Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 100000, selfEmployedMinSalary: 150000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Reserve Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: null, selfEmployedMinSalary: null },
  { bankName: "Axis Bank", cardName: "Axis Bank Atlas Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 100000, selfEmployedMinSalary: 125000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Vistara Signature Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "Axis Bank", cardName: "Flipkart Axis Bank Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 15000, selfEmployedMinSalary: 30000 },
  { bankName: "Axis Bank", cardName: "IndianOil Axis Bank Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 20000, selfEmployedMinSalary: 25000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Burgundy Private Credit Card", salariedMinAge: 18, salariedMaxAge: 70, selfEmployedMinAge: 18, selfEmployedMaxAge: 70, salariedMinSalary: 1000000, selfEmployedMinSalary: 1000000 },
  { bankName: "SBI", cardName: "SimplyCLICK SBI Card", salariedMinAge: 21, salariedMaxAge: 70, selfEmployedMinAge: 25, selfEmployedMaxAge: 70, salariedMinSalary: 15000, selfEmployedMinSalary: 15000 },
  { bankName: "SBI", cardName: "SimplySAVE SBI Card", salariedMinAge: 21, salariedMaxAge: 70, selfEmployedMinAge: 25, selfEmployedMaxAge: 70, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "SBI", cardName: "Cashback SBI Card", salariedMinAge: 21, salariedMaxAge: 70, selfEmployedMinAge: 25, selfEmployedMaxAge: 70, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "SBI", cardName: "Flipkart SBI Credit Card", salariedMinAge: 21, salariedMaxAge: 70, selfEmployedMinAge: 25, selfEmployedMaxAge: 70, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "SBI", cardName: "BPCL SBI Card", salariedMinAge: 21, salariedMaxAge: 70, selfEmployedMinAge: 25, selfEmployedMaxAge: 70, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "SBI", cardName: "IRCTC SBI Platinum Card", salariedMinAge: 21, salariedMaxAge: 70, selfEmployedMinAge: 25, selfEmployedMaxAge: 70, salariedMinSalary: 20000, selfEmployedMinSalary: 20000 },
  { bankName: "SBI", cardName: "SBI Card ELITE", salariedMinAge: 21, salariedMaxAge: 70, selfEmployedMinAge: 25, selfEmployedMaxAge: 70, salariedMinSalary: 60000, selfEmployedMinSalary: 60000 },
  { bankName: "SBI", cardName: "SBI Card PRIME", salariedMinAge: 21, salariedMaxAge: 70, selfEmployedMinAge: 25, selfEmployedMaxAge: 70, salariedMinSalary: 32000, selfEmployedMinSalary: 32000 },
  { bankName: "SBI", cardName: "SBI Aurum", salariedMinAge: 21, salariedMaxAge: 70, selfEmployedMinAge: 25, selfEmployedMaxAge: 70, salariedMinSalary: null, selfEmployedMinSalary: null },
  { bankName: "American Express", cardName: "Gold Card", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "American Express", cardName: "Platinum Travel Credit Card", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "American Express", cardName: "Platinum ReserveSM", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "American Express", cardName: "The Platinum Card®", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: 208125, selfEmployedMinSalary: 208125 },
  { bankName: "HSBC", cardName: "HSBC Visa Platinum Credit Card", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "HSBC", cardName: "HSBC RuPay Platinum Credit Card", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "HSBC", cardName: "HSBC Live+ Credit Card", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "HSBC", cardName: "HSBC RuPay Cashback Credit Card", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "HSBC", cardName: "HSBC TravelOne Credit Card", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: 50000, selfEmployedMinSalary: 50000 },
  { bankName: "HSBC", cardName: "HSBC Premier Credit Card", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: 300000, selfEmployedMinSalary: 300000 },
  { bankName: "HSBC", cardName: "HSBC Taj Credit Card", salariedMinAge: 25, salariedMaxAge: 75, selfEmployedMinAge: 25, selfEmployedMaxAge: 75, salariedMinSalary: 325000, selfEmployedMinSalary: 500000 },
  { bankName: "HSBC", cardName: "HSBC Privé", salariedMinAge: 18, salariedMaxAge: 65, selfEmployedMinAge: 18, selfEmployedMaxAge: 65, salariedMinSalary: null, selfEmployedMinSalary: null },
  { bankName: "Yes Bank", cardName: "Kiwi", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 60, salariedMinSalary: 25000, selfEmployedMinSalary: 41666 },
  { bankName: "Federal Bank", cardName: "Scapia", salariedMinAge: 21, salariedMaxAge: 60, selfEmployedMinAge: 21, selfEmployedMaxAge: 60, salariedMinSalary: 41666, selfEmployedMinSalary: 41666 },
];

export const cardCategories: CardCategory[] = [
  { bankName: "HDFC Bank", cardName: "Millenia", category1: "Shopping cashback", category2: "Lifestyle" },
  { bankName: "HDFC Bank", cardName: "Indian Oil", category1: "Fuel", category2: null },
  { bankName: "HDFC Bank", cardName: "Pixel play", category1: "Shopping cashback", category2: null },
  { bankName: "HDFC Bank", cardName: "Freedom", category1: "Entry-level Rewards", category2: null },
  { bankName: "HDFC Bank", cardName: "Infinia", category1: "Super Premium Lifestyle", category2: "Travel" },
  { bankName: "HDFC Bank", cardName: "Diners club black", category1: "Super Premium Lifestyle", category2: "Travel" },
  { bankName: "HDFC Bank", cardName: "Moneyback+", category1: "Shopping cashback", category2: null },
  { bankName: "HDFC Bank", cardName: "Swiggy", category1: "Food", category2: null },
  { bankName: "HDFC Bank", cardName: "Tata neu plus", category1: "Shopping cashback", category2: "Groceries" },
  { bankName: "HDFC Bank", cardName: "Tata neu infinity", category1: "Shopping cashback", category2: "Groceries" },
  { bankName: "HDFC Bank", cardName: "Phonepe HDFC Bank Uno", category1: "UPI", category2: null },
  { bankName: "HDFC Bank", cardName: "Marriott bonvoy", category1: "Hotel Travel", category2: null },
  { bankName: "HDFC Bank", cardName: "IRCTC", category1: "Travel Railway", category2: null },
  { bankName: "HDFC Bank", cardName: "Diners club privilege", category1: "Premium Lifestyle", category2: "Travel" },
  { bankName: "HDFC Bank", cardName: "Shoppers stop", category1: "Shopping cashback", category2: null },
  { bankName: "HDFC Bank", cardName: "Shoppers stop black", category1: "Premium Lifestyle", category2: null },
  { bankName: "HDFC Bank", cardName: "Regalia gold", category1: "Premium Lifestyle", category2: "Travel" },
  { bankName: "ICICI Bank", cardName: "Coral", category1: "Lifestyle", category2: null },
  { bankName: "ICICI Bank", cardName: "Rubyx", category1: "Premium Lifestyle", category2: null },
  { bankName: "ICICI Bank", cardName: "Sapphiro", category1: "Premium Lifestyle", category2: "Travel" },
  { bankName: "ICICI Bank", cardName: "Emeralde Private (Metal)", category1: "Super Premium Lifestyle", category2: null },
  { bankName: "ICICI Bank", cardName: "Platinum Chip", category1: "Entry-level Rewards", category2: null },
  { bankName: "ICICI Bank", cardName: "Amazon Pay ICICI", category1: "Shopping cashback", category2: null },
  { bankName: "ICICI Bank", cardName: "HPCL (Coral/Super Saver)", category1: "Fuel", category2: null },
  { bankName: "ICICI Bank", cardName: "MakeMyTrip ICICI", category1: "Travel", category2: null },
  { bankName: "ICICI Bank", cardName: "Adani One ICICI Platinum", category1: "Travel", category2: null },
  { bankName: "ICICI Bank", cardName: "Manchester United (Platinum/Signature)", category1: "Sports", category2: null },
  { bankName: "ICICI Bank", cardName: "Expressions Credit Card", category1: "Lifestyle", category2: null },
  { bankName: "Axis Bank", cardName: "Axis Bank Ace Credit Card", category1: "Shopping cashback", category2: null },
  { bankName: "Axis Bank", cardName: "Axis Bank Neo Credit Card", category1: "Entry-level Rewards", category2: null },
  { bankName: "Axis Bank", cardName: "Axis Bank My Zone Credit Card", category1: "Lifestyle", category2: null },
  { bankName: "Axis Bank", cardName: "Axis Bank Select Credit Card", category1: "Premium Lifestyle", category2: null },
  { bankName: "Axis Bank", cardName: "Axis Bank Privilege Credit Card", category1: "Travel", category2: "Lifestyle" },
  { bankName: "Axis Bank", cardName: "Axis Bank Magnus Credit Card", category1: "Super Premium Lifestyle", category2: null },
  { bankName: "Axis Bank", cardName: "Axis Bank Reserve Credit Card", category1: "Super Premium Lifestyle", category2: null },
  { bankName: "Axis Bank", cardName: "Axis Bank Atlas Credit Card", category1: "Travel", category2: null },
  { bankName: "Axis Bank", cardName: "Axis Bank Vistara Signature Credit Card", category1: "Travel", category2: null },
  { bankName: "Axis Bank", cardName: "Flipkart Axis Bank Credit Card", category1: "Shopping cashback", category2: null },
  { bankName: "Axis Bank", cardName: "IndianOil Axis Bank Credit Card", category1: "Fuel", category2: null },
  { bankName: "Axis Bank", cardName: "Axis Bank Burgundy Private Credit Card", category1: "Super Premium Lifestyle", category2: null },
  { bankName: "SBI", cardName: "SimplyCLICK SBI Card", category1: "Online", category2: null },
  { bankName: "SBI", cardName: "SimplySAVE SBI Card", category1: "Retail", category2: null },
  { bankName: "SBI", cardName: "Cashback SBI Card", category1: "Shopping cashback", category2: null },
  { bankName: "SBI", cardName: "Flipkart SBI Credit Card", category1: "Shopping cashback", category2: null },
  { bankName: "SBI", cardName: "BPCL SBI Card", category1: "Fuel", category2: null },
  { bankName: "SBI", cardName: "IRCTC SBI Platinum Card", category1: "Travel Railway", category2: null },
  { bankName: "SBI", cardName: "SBI Card ELITE", category1: "Premium Lifestyle", category2: null },
  { bankName: "SBI", cardName: "SBI Card PRIME", category1: "Lifestyle", category2: null },
  { bankName: "SBI", cardName: "SBI Aurum", category1: "Super Premium Lifestyle", category2: null },
  { bankName: "American Express", cardName: "Gold Card", category1: "Rewards", category2: null },
  { bankName: "American Express", cardName: "Platinum Travel Credit Card", category1: "Travel", category2: null },
  { bankName: "American Express", cardName: "Platinum ReserveSM", category1: "Premium Lifestyle", category2: null },
  { bankName: "American Express", cardName: "The Platinum Card®", category1: "Super Premium Lifestyle", category2: null },
  { bankName: "HSBC", cardName: "HSBC Visa Platinum Credit Card", category1: "Lifestyle", category2: null },
  { bankName: "HSBC", cardName: "HSBC RuPay Platinum Credit Card", category1: "Rewards", category2: "UPI" },
  { bankName: "HSBC", cardName: "HSBC Live+ Credit Card", category1: "Groceries", category2: null },
  { bankName: "HSBC", cardName: "HSBC RuPay Cashback Credit Card", category1: "Shopping cashback", category2: null },
  { bankName: "HSBC", cardName: "HSBC TravelOne Credit Card", category1: "Travel", category2: null },
  { bankName: "HSBC", cardName: "HSBC Premier Credit Card", category1: "Super Premium Lifestyle", category2: null },
  { bankName: "HSBC", cardName: "HSBC Taj Credit Card", category1: "Travel", category2: null },
  { bankName: "HSBC", cardName: "HSBC Privé", category1: "Super Premium Lifestyle", category2: null },
  { bankName: "Yes Bank", cardName: "Kiwi", category1: "UPI", category2: null },
  { bankName: "Federal Bank", cardName: "Scapia", category1: "Travel", category2: "Forex" },
];

export const cardScores: CardScore[] = [
  { bankName: "HDFC Bank", cardName: "Millenia", category1: "Shopping cashback", baseRewardRate: "1.00%", joiningFees: 1000, multiplierCategory: "Online Spends", joiningBenefitValue: 1000, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HDFC Bank", cardName: "Indian Oil", category1: "Fuel", baseRewardRate: "2.00%", joiningFees: 500, multiplierCategory: "Indian Oil Outlets", joiningBenefitValue: 500, spend1L: 2000, spend3L: 6000, spend5L: 10000, spend10L: 20000, spend15L: 30000, spend25L: 50000 },
  { bankName: "HDFC Bank", cardName: "Pixel play", category1: "Shopping cashback", baseRewardRate: "0.50%", joiningFees: 2500, multiplierCategory: "Pick 2 Categories", joiningBenefitValue: 1500, spend1L: -500, spend3L: 500, spend5L: 1500, spend10L: 4000, spend15L: 6500, spend25L: 11500 },
  { bankName: "HDFC Bank", cardName: "Freedom", category1: "Entry-level Rewards", baseRewardRate: "1.00%", joiningFees: 500, multiplierCategory: "Birthday Spends", joiningBenefitValue: 500, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HDFC Bank", cardName: "Infinia", category1: "Super Premium Lifestyle", baseRewardRate: "3.30%", joiningFees: 12500, multiplierCategory: "Travel/Dining on SmartBuy", joiningBenefitValue: 12500, spend1L: 3300, spend3L: 9900, spend5L: 16500, spend10L: 33000, spend15L: 49500, spend25L: 82500 },
  { bankName: "HDFC Bank", cardName: "Diners club black", category1: "Super Premium Lifestyle", baseRewardRate: "3.30%", joiningFees: 10000, multiplierCategory: "Travel/Dining on SmartBuy", joiningBenefitValue: 10000, spend1L: 3300, spend3L: 9900, spend5L: 16500, spend10L: 33000, spend15L: 49500, spend25L: 82500 },
  { bankName: "HDFC Bank", cardName: "Moneyback+", category1: "Shopping cashback", baseRewardRate: "0.50%", joiningFees: 500, multiplierCategory: "Online Spends", joiningBenefitValue: 125, spend1L: 125, spend3L: 1125, spend5L: 2125, spend10L: 4625, spend15L: 7125, spend25L: 12125 },
  { bankName: "HDFC Bank", cardName: "Swiggy", category1: "Food", baseRewardRate: "1.00%", joiningFees: 500, multiplierCategory: "Swiggy Spends", joiningBenefitValue: 500, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HDFC Bank", cardName: "Tata neu plus", category1: "Shopping cashback", baseRewardRate: "1.00%", joiningFees: 499, multiplierCategory: "Tata Neu App Spends", joiningBenefitValue: 499, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HDFC Bank", cardName: "Tata neu infinity", category1: "Shopping cashback", baseRewardRate: "1.50%", joiningFees: 1499, multiplierCategory: "Tata Neu App Spends", joiningBenefitValue: 1499, spend1L: 1500, spend3L: 4500, spend5L: 7500, spend10L: 15000, spend15L: 22500, spend25L: 37500 },
  { bankName: "HDFC Bank", cardName: "Phonepe HDFC Bank Uno", category1: "UPI", baseRewardRate: "0.50%", joiningFees: 499, multiplierCategory: "Utility & PhonePe Spends", joiningBenefitValue: 499, spend1L: 500, spend3L: 1500, spend5L: 2500, spend10L: 5000, spend15L: 7500, spend25L: 12500 },
  { bankName: "HDFC Bank", cardName: "Marriott bonvoy", category1: "Hotel Travel", baseRewardRate: "1.50%", joiningFees: 3000, multiplierCategory: "Marriott Spends", joiningBenefitValue: 3000, spend1L: 1500, spend3L: 4500, spend5L: 7500, spend10L: 15000, spend15L: 22500, spend25L: 37500 },
  { bankName: "HDFC Bank", cardName: "IRCTC", category1: "Travel Railway", baseRewardRate: "1.00%", joiningFees: 500, multiplierCategory: "IRCTC Bookings", joiningBenefitValue: 500, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HDFC Bank", cardName: "Diners club privilege", category1: "Premium Lifestyle", baseRewardRate: "2.00%", joiningFees: 2500, multiplierCategory: "Retail Spends", joiningBenefitValue: 2500, spend1L: 2000, spend3L: 6000, spend5L: 10000, spend10L: 20000, spend15L: 30000, spend25L: 50000 },
  { bankName: "HDFC Bank", cardName: "Shoppers stop", category1: "Shopping cashback", baseRewardRate: "1.00%", joiningFees: 1000, multiplierCategory: "Shoppers Stop Outlets", joiningBenefitValue: 1000, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HDFC Bank", cardName: "Shoppers stop black", category1: "Premium Lifestyle", baseRewardRate: "2.00%", joiningFees: 4500, multiplierCategory: "Shoppers Stop Outlets", joiningBenefitValue: 4500, spend1L: 2000, spend3L: 6000, spend5L: 10000, spend10L: 20000, spend15L: 30000, spend25L: 50000 },
  { bankName: "HDFC Bank", cardName: "Regalia gold", category1: "Premium Lifestyle", baseRewardRate: "1.50%", joiningFees: 2500, multiplierCategory: "Retail & International Spends", joiningBenefitValue: 2500, spend1L: 1500, spend3L: 4500, spend5L: 7500, spend10L: 15000, spend15L: 22500, spend25L: 37500 },
  { bankName: "ICICI Bank", cardName: "Coral", category1: "Lifestyle", baseRewardRate: "0.50%", joiningFees: 500, multiplierCategory: "Dining & Groceries", joiningBenefitValue: 500, spend1L: 500, spend3L: 1500, spend5L: 2500, spend10L: 5000, spend15L: 7500, spend25L: 12500 },
  { bankName: "ICICI Bank", cardName: "Rubyx", category1: "Premium Lifestyle", baseRewardRate: "1.00%", joiningFees: 2000, multiplierCategory: "International Spends", joiningBenefitValue: 2000, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "ICICI Bank", cardName: "Sapphiro", category1: "Premium Lifestyle", baseRewardRate: "1.00%", joiningFees: 3000, multiplierCategory: "International Spends", joiningBenefitValue: 3000, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "ICICI Bank", cardName: "Emeralde Private (Metal)", category1: "Super Premium Lifestyle", baseRewardRate: "1.50%", joiningFees: 50000, multiplierCategory: "International Spends", joiningBenefitValue: 50000, spend1L: 1500, spend3L: 4500, spend5L: 7500, spend10L: 15000, spend15L: 22500, spend25L: 37500 },
  { bankName: "ICICI Bank", cardName: "Platinum Chip", category1: "Entry-level Rewards", baseRewardRate: "0.50%", joiningFees: 0, multiplierCategory: "Departmental & Groceries", joiningBenefitValue: 0, spend1L: 500, spend3L: 1500, spend5L: 2500, spend10L: 5000, spend15L: 7500, spend25L: 12500 },
  { bankName: "ICICI Bank", cardName: "Amazon Pay ICICI", category1: "Shopping cashback", baseRewardRate: "1.00%", joiningFees: 0, multiplierCategory: "Amazon India Spends", joiningBenefitValue: 0, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "ICICI Bank", cardName: "HPCL (Coral/Super Saver)", category1: "Fuel", baseRewardRate: "1.00%", joiningFees: 500, multiplierCategory: "HPCL Outlets", joiningBenefitValue: 500, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "ICICI Bank", cardName: "MakeMyTrip ICICI", category1: "Travel", baseRewardRate: "1.00%", joiningFees: 500, multiplierCategory: "MakeMyTrip Spends", joiningBenefitValue: 500, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "ICICI Bank", cardName: "Adani One ICICI Platinum", category1: "Travel", baseRewardRate: "1.00%", joiningFees: 500, multiplierCategory: "Adani One App Spends", joiningBenefitValue: 500, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "ICICI Bank", cardName: "Manchester United (Platinum/Signature)", category1: "Sports", baseRewardRate: "1.00%", joiningFees: 500, multiplierCategory: "Manchester United Spends", joiningBenefitValue: 500, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "ICICI Bank", cardName: "Expressions Credit Card", category1: "Lifestyle", baseRewardRate: "0.50%", joiningFees: 500, multiplierCategory: "Retail Spends", joiningBenefitValue: 500, spend1L: 500, spend3L: 1500, spend5L: 2500, spend10L: 5000, spend15L: 7500, spend25L: 12500 },
  { bankName: "Axis Bank", cardName: "Axis Bank Ace Credit Card", category1: "Shopping cashback", baseRewardRate: "1.50%", joiningFees: 499, multiplierCategory: "Utility Bill Payments (Via Google Pay)", joiningBenefitValue: 499, spend1L: 1500, spend3L: 4500, spend5L: 7500, spend10L: 15000, spend15L: 22500, spend25L: 37500 },
  { bankName: "Axis Bank", cardName: "Axis Bank Neo Credit Card", category1: "Entry-level Rewards", baseRewardRate: "0.50%", joiningFees: 250, multiplierCategory: "Online Spends", joiningBenefitValue: 250, spend1L: 500, spend3L: 1500, spend5L: 2500, spend10L: 5000, spend15L: 7500, spend25L: 12500 },
  { bankName: "Axis Bank", cardName: "Axis Bank My Zone Credit Card", category1: "Lifestyle", baseRewardRate: "0.50%", joiningFees: 500, multiplierCategory: "Movie & Dining Spends", joiningBenefitValue: 500, spend1L: 500, spend3L: 1500, spend5L: 2500, spend10L: 5000, spend15L: 7500, spend25L: 12500 },
  { bankName: "Axis Bank", cardName: "Axis Bank Select Credit Card", category1: "Premium Lifestyle", baseRewardRate: "2.00%", joiningFees: 3000, multiplierCategory: "International Spends", joiningBenefitValue: 3000, spend1L: 2000, spend3L: 6000, spend5L: 10000, spend10L: 20000, spend15L: 30000, spend25L: 50000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Privilege Credit Card", category1: "Travel", baseRewardRate: "1.50%", joiningFees: 1500, multiplierCategory: "Travel Spends", joiningBenefitValue: 1500, spend1L: 1500, spend3L: 4500, spend5L: 7500, spend10L: 15000, spend15L: 22500, spend25L: 37500 },
  { bankName: "Axis Bank", cardName: "Axis Bank Magnus Credit Card", category1: "Super Premium Lifestyle", baseRewardRate: "2.40%", joiningFees: 12500, multiplierCategory: "Travel & International Spends", joiningBenefitValue: 12500, spend1L: 2400, spend3L: 7200, spend5L: 12000, spend10L: 24000, spend15L: 36000, spend25L: 60000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Reserve Credit Card", category1: "Super Premium Lifestyle", baseRewardRate: "3.00%", joiningFees: 50000, multiplierCategory: "International & Luxury Spends", joiningBenefitValue: 50000, spend1L: 3000, spend3L: 9000, spend5L: 15000, spend10L: 30000, spend15L: 45000, spend25L: 75000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Atlas Credit Card", category1: "Travel", baseRewardRate: "7.20%", joiningFees: 5000, multiplierCategory: "Travel Bookings", joiningBenefitValue: 9000, spend1L: 11200, spend3L: 25600, spend5L: 40000, spend10L: 76000, spend15L: 112000, spend25L: 184000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Vistara Signature Credit Card", category1: "Travel", baseRewardRate: "1.50%", joiningFees: 3000, multiplierCategory: "Vistara Bookings", joiningBenefitValue: 3000, spend1L: 1500, spend3L: 4500, spend5L: 7500, spend10L: 15000, spend15L: 22500, spend25L: 37500 },
  { bankName: "Axis Bank", cardName: "Flipkart Axis Bank Credit Card", category1: "Shopping cashback", baseRewardRate: "1.50%", joiningFees: 500, multiplierCategory: "Flipkart Spends", joiningBenefitValue: 500, spend1L: 1500, spend3L: 4500, spend5L: 257501, spend10L: 265001, spend15L: 272501, spend25L: 287501 },
  { bankName: "Axis Bank", cardName: "IndianOil Axis Bank Credit Card", category1: "Fuel", baseRewardRate: "1.00%", joiningFees: 500, multiplierCategory: "Indian Oil Outlets", joiningBenefitValue: 500, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "Axis Bank", cardName: "Axis Bank Burgundy Private Credit Card", category1: "Super Premium Lifestyle", baseRewardRate: "3.00%", joiningFees: 50000, multiplierCategory: "International & Luxury Spends", joiningBenefitValue: 50000, spend1L: 3000, spend3L: 9000, spend5L: 15000, spend10L: 30000, spend15L: 45000, spend25L: 75000 },
  { bankName: "SBI", cardName: "SimplyCLICK SBI Card", category1: "Online", baseRewardRate: "1.00%", joiningFees: 499, multiplierCategory: "Online Partners (Amazon, BookMyShow, etc.)", joiningBenefitValue: 500, spend1L: 1001, spend3L: 3001, spend5L: 5001, spend10L: 10001, spend15L: 15001, spend25L: 25001 },
  { bankName: "SBI", cardName: "SimplySAVE SBI Card", category1: "Retail", baseRewardRate: "0.50%", joiningFees: 499, multiplierCategory: "Dining, Movies, Departmental Stores", joiningBenefitValue: 500, spend1L: 501, spend3L: 1501, spend5L: 2501, spend10L: 5001, spend15L: 7501, spend25L: 12501 },
  { bankName: "SBI", cardName: "Cashback SBI Card", category1: "Shopping cashback", baseRewardRate: "1.00%", joiningFees: 999, multiplierCategory: "Online Spends", joiningBenefitValue: 1000, spend1L: 1001, spend3L: 3001, spend5L: 5001, spend10L: 10001, spend15L: 15001, spend25L: 25001 },
  { bankName: "SBI", cardName: "Flipkart SBI Credit Card", category1: "Shopping cashback", baseRewardRate: "1.00%", joiningFees: 500, multiplierCategory: "Flipkart Spends", joiningBenefitValue: 500, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "SBI", cardName: "BPCL SBI Card", category1: "Fuel", baseRewardRate: "1.00%", joiningFees: 500, multiplierCategory: "BPCL Outlets", joiningBenefitValue: 500, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "SBI", cardName: "IRCTC SBI Platinum Card", category1: "Travel Railway", baseRewardRate: "5.00%", joiningFees: 500, multiplierCategory: "IRCTC Bookings", joiningBenefitValue: 500, spend1L: 5000, spend3L: 15000, spend5L: 25000, spend10L: 50000, spend15L: 75000, spend25L: 125000 },
  { bankName: "SBI", cardName: "SBI Card ELITE", category1: "Premium Lifestyle", baseRewardRate: "2.00%", joiningFees: 4999, multiplierCategory: "Dining, Departmental Stores, International Spends", joiningBenefitValue: 5000, spend1L: 2001, spend3L: 6001, spend5L: 10001, spend10L: 20001, spend15L: 30001, spend25L: 50001 },
  { bankName: "SBI", cardName: "SBI Card PRIME", category1: "Lifestyle", baseRewardRate: "1.00%", joiningFees: 2999, multiplierCategory: "Dining, Groceries, Departmental Stores", joiningBenefitValue: 3000, spend1L: 1001, spend3L: 3001, spend5L: 5001, spend10L: 10001, spend15L: 15001, spend25L: 25001 },
  { bankName: "SBI", cardName: "SBI Aurum", category1: "Super Premium Lifestyle", baseRewardRate: "2.00%", joiningFees: 9999, multiplierCategory: "International Spends", joiningBenefitValue: 10000, spend1L: 2001, spend3L: 6001, spend5L: 10001, spend10L: 20001, spend15L: 30001, spend25L: 50001 },
  { bankName: "American Express", cardName: "Gold Card", category1: "Rewards", baseRewardRate: "0.70%", joiningFees: 1000, multiplierCategory: "Retail Spends", joiningBenefitValue: 1000, spend1L: 700, spend3L: 2100, spend5L: 3500, spend10L: 7000, spend15L: 10500, spend25L: 17500 },
  { bankName: "American Express", cardName: "Platinum Travel Credit Card", category1: "Travel", baseRewardRate: "1.00%", joiningFees: 3500, multiplierCategory: "Travel Spends", joiningBenefitValue: 3500, spend1L: 1000, spend3L: 18000, spend5L: 2500030000, spend10L: 2500035000, spend15L: 2500040000, spend25L: 2500050000 },
  { bankName: "American Express", cardName: "Platinum ReserveSM", category1: "Premium Lifestyle", baseRewardRate: "1.00%", joiningFees: 5000, multiplierCategory: "Dining & International Spends", joiningBenefitValue: 5000, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "American Express", cardName: "The Platinum Card®", category1: "Super Premium Lifestyle", baseRewardRate: "1.00%", joiningFees: 60000, multiplierCategory: "International Spends", joiningBenefitValue: 60000, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HSBC", cardName: "HSBC Visa Platinum Credit Card", category1: "Lifestyle", baseRewardRate: "1.00%", joiningFees: 0, multiplierCategory: "Dining & Entertainment", joiningBenefitValue: 0, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HSBC", cardName: "HSBC RuPay Platinum Credit Card", category1: "Rewards", baseRewardRate: "1.00%", joiningFees: 0, multiplierCategory: "UPI Transactions", joiningBenefitValue: 0, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HSBC", cardName: "HSBC Live+ Credit Card", category1: "Groceries", baseRewardRate: "1.00%", joiningFees: 0, multiplierCategory: "Groceries & Dining Spends", joiningBenefitValue: 0, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HSBC", cardName: "HSBC RuPay Cashback Credit Card", category1: "Shopping cashback", baseRewardRate: "1.00%", joiningFees: 0, multiplierCategory: "Online Spends", joiningBenefitValue: 0, spend1L: 1000, spend3L: 3000, spend5L: 5000, spend10L: 10000, spend15L: 15000, spend25L: 25000 },
  { bankName: "HSBC", cardName: "HSBC TravelOne Credit Card", category1: "Travel", baseRewardRate: "1.50%", joiningFees: 5000, multiplierCategory: "Travel Bookings", joiningBenefitValue: 5000, spend1L: 1500, spend3L: 4500, spend5L: 7500, spend10L: 15000, spend15L: 22500, spend25L: 37500 },
  { bankName: "HSBC", cardName: "HSBC Premier Credit Card", category1: "Super Premium Lifestyle", baseRewardRate: "2.00%", joiningFees: 0, multiplierCategory: "International Spends", joiningBenefitValue: 0, spend1L: 2000, spend3L: 6000, spend5L: 10000, spend10L: 20000, spend15L: 30000, spend25L: 50000 },
  { bankName: "HSBC", cardName: "HSBC Taj Credit Card", category1: "Travel", baseRewardRate: "2.00%", joiningFees: 5000, multiplierCategory: "Taj Stays & Services", joiningBenefitValue: 5000, spend1L: 2000, spend3L: 6000, spend5L: 10000, spend10L: 20000, spend15L: 30000, spend25L: 50000 },
  { bankName: "Yes Bank", cardName: "Kiwi", category1: "UPI", baseRewardRate: "0.50%", joiningFees: 0, multiplierCategory: "UPI Transactions", joiningBenefitValue: 0, spend1L: 500, spend3L: 1500, spend5L: 2500, spend10L: 5000, spend15L: 7500, spend25L: 12500 },
  { bankName: "Federal Bank", cardName: "Scapia", category1: "Travel", baseRewardRate: "0.00%", joiningFees: 0, multiplierCategory: "Booking on Scapia App", joiningBenefitValue: 0, spend1L: 0, spend3L: 0, spend5L: 0, spend10L: 0, spend15L: 0, spend25L: 0 },
];

export function getAllCards(): string[] {
  return cardEligibility.map(card => `${card.bankName} - ${card.cardName}`);
}

export function getSpendTier(annualSpend: number): keyof Pick<CardScore, 'spend1L' | 'spend3L' | 'spend5L' | 'spend10L' | 'spend15L' | 'spend25L'> {
  if (annualSpend >= 2500000) return 'spend25L';
  if (annualSpend >= 1500000) return 'spend15L';
  if (annualSpend >= 1000000) return 'spend10L';
  if (annualSpend >= 500000) return 'spend5L';
  if (annualSpend >= 300000) return 'spend3L';
  return 'spend1L';
}

export interface UserEligibility {
  age: number;
  monthlyIncome: number;
  employmentType: 'salaried' | 'self-employed';
}

export interface CardRecommendation {
  bankName: string;
  cardName: string;
  score: number;
  displayScore: string;
  category: string;
  multiplierCategory: string;
  baseRewardRate: string;
  joiningFees: number;
}

export function filterEligibleCards(eligibility: UserEligibility): CardEligibility[] {
  return cardEligibility.filter(card => {
    const isSalaried = eligibility.employmentType === 'salaried';
    const minAge = isSalaried ? card.salariedMinAge : card.selfEmployedMinAge;
    const maxAge = isSalaried ? card.salariedMaxAge : card.selfEmployedMaxAge;
    const minSalary = isSalaried ? card.salariedMinSalary : card.selfEmployedMinSalary;

    if (minSalary === null) return false;
    
    return (
      eligibility.age >= minAge &&
      eligibility.age <= maxAge &&
      eligibility.monthlyIncome >= minSalary
    );
  });
}

export function filterByCategory(eligibleCards: CardEligibility[], category: string): CardEligibility[] {
  return eligibleCards.filter(card => {
    const cardCat = cardCategories.find(
      c => c.bankName === card.bankName && c.cardName === card.cardName
    );
    if (!cardCat) return false;
    return cardCat.category1 === category || cardCat.category2 === category;
  });
}

export function getTopRecommendation(
  eligibleCards: CardEligibility[],
  monthlyIncome: number,
  existingCards: string[]
): CardRecommendation | null {
  const annualSpend = monthlyIncome * 12 * 0.4;
  const spendTier = getSpendTier(annualSpend);

  const recommendations: CardRecommendation[] = [];

  for (const card of eligibleCards) {
    const cardFullName = `${card.bankName} - ${card.cardName}`;
    if (existingCards.includes(cardFullName)) continue;

    const scoreData = cardScores.find(
      s => s.bankName === card.bankName && s.cardName === card.cardName
    );
    if (!scoreData) continue;

    const rawScore = scoreData[spendTier];
    const displayScore = Math.min(((rawScore / 10000) * 10), 10).toFixed(1);

    recommendations.push({
      bankName: card.bankName,
      cardName: card.cardName,
      score: rawScore,
      displayScore,
      category: scoreData.category1,
      multiplierCategory: scoreData.multiplierCategory,
      baseRewardRate: scoreData.baseRewardRate,
      joiningFees: scoreData.joiningFees,
    });
  }

  recommendations.sort((a, b) => b.score - a.score);
  return recommendations[0] || null;
}

export function getTopRecommendations(
  eligibleCards: CardEligibility[],
  monthlyIncome: number,
  existingCards: string[],
  limit: number = 5
): CardRecommendation[] {
  const annualSpend = monthlyIncome * 12 * 0.4;
  const spendTier = getSpendTier(annualSpend);

  const recommendations: CardRecommendation[] = [];

  for (const card of eligibleCards) {
    const cardFullName = `${card.bankName} - ${card.cardName}`;
    if (existingCards.includes(cardFullName)) continue;

    const scoreData = cardScores.find(
      s => s.bankName === card.bankName && s.cardName === card.cardName
    );
    if (!scoreData) continue;

    const rawScore = scoreData[spendTier];
    const displayScore = Math.min(((rawScore / 10000) * 10), 10).toFixed(1);

    recommendations.push({
      bankName: card.bankName,
      cardName: card.cardName,
      score: rawScore,
      displayScore,
      category: scoreData.category1,
      multiplierCategory: scoreData.multiplierCategory,
      baseRewardRate: scoreData.baseRewardRate,
      joiningFees: scoreData.joiningFees,
    });
  }

  recommendations.sort((a, b) => b.score - a.score);
  return recommendations.slice(0, limit);
}
